import type {Mwn} from 'mwn';
import type {RawRequestParams} from 'mwn/build/core';
import chalk from 'chalk';
import {env} from 'node:process';
import {execFileSync} from 'node:child_process';

/**
 * Proxy settings resolved for deployment
 */
interface DeployProxySettings {
	/** Comma-separated hosts which should be connected to directly */
	noProxy: string | undefined;
	/** Description of where the proxy setting comes from */
	source: string;
	/** Proxy URL, e.g. `http://127.0.0.1:7890` */
	url: string;
}

/**
 * @private
 */
const PROXY_ENV_NAMES = ['https_proxy', 'HTTPS_PROXY', 'all_proxy', 'ALL_PROXY', 'http_proxy', 'HTTP_PROXY'] as const;

/**
 * @private
 */
const NO_PROXY_ENV_NAMES = ['no_proxy', 'NO_PROXY'] as const;

/**
 * @private
 */
const WINDOWS_INTERNET_SETTINGS_KEY = 'HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Internet Settings';

/**
 * Read the first non-empty value of the given environment variables
 *
 * @private
 * @param {string[]} names Environment variable names, in priority order
 * @return {string|undefined}
 */
const getEnvValue = (names: readonly string[]): string | undefined => {
	for (const name of names) {
		const value = env[name]?.trim();
		if (value) {
			return value;
		}
	}

	return undefined;
};

/**
 * Normalize a proxy address into a `URL` object
 *
 * @private
 * @param {string} rawValue Proxy address, may omit the protocol
 * @return {URL|undefined} `undefined` if the address is invalid or the protocol is unsupported
 */
const normalizeProxyUrl = (rawValue: string): URL | undefined => {
	const value = rawValue.trim();
	if (!value) {
		return undefined;
	}

	const withProtocol = /^[a-z][a-z\d+.-]*:\/\//i.test(value) ? value : `http://${value}`;
	let url: URL;
	try {
		url = new URL(withProtocol);
	} catch {
		return undefined;
	}

	// Only HTTP(S) proxies can be used by axios without an extra agent implementation
	if (!url.hostname || (url.protocol !== 'http:' && url.protocol !== 'https:')) {
		return undefined;
	}

	return url;
};

/**
 * Read a value from the Windows internet settings registry key
 *
 * @private
 * @param {string} name Value name
 * @return {string|undefined}
 */
const readWindowsRegistryValue = (name: string): string | undefined => {
	let output: string;
	try {
		output = execFileSync('reg', ['query', WINDOWS_INTERNET_SETTINGS_KEY, '/v', name], {
			encoding: 'utf8',
			windowsHide: true,
		});
	} catch {
		return undefined;
	}

	return output.match(/REG_\w+\s+(.+?)\s*$/m)?.[1];
};

/**
 * Pick the proxy address out of the Windows `ProxyServer` value
 *
 * @private
 * @param {string} rawValue The raw `ProxyServer` value
 * @return {string|undefined}
 */
const pickWindowsProxyServer = (rawValue: string): string | undefined => {
	if (!rawValue.includes('=')) {
		return rawValue;
	}

	const protocols = new Map<string, string>();
	for (const part of rawValue.split(';')) {
		const separatorIndex = part.indexOf('=');
		if (separatorIndex < 1) {
			continue;
		}
		protocols.set(part.slice(0, separatorIndex).trim().toLowerCase(), part.slice(separatorIndex + 1).trim());
	}

	return protocols.get('https') ?? protocols.get('http');
};

/**
 * Detect the proxy configured in the Windows system settings
 *
 * @private
 * @return {DeployProxySettings|undefined}
 */
const getWindowsSystemProxy = (): DeployProxySettings | undefined => {
	if (readWindowsRegistryValue('ProxyEnable') !== '0x1') {
		return undefined;
	}

	const proxyServer = readWindowsRegistryValue('ProxyServer');
	if (!proxyServer) {
		if (readWindowsRegistryValue('AutoConfigURL')) {
			console.log(
				chalk.yellow(
					'━ A proxy auto-config (PAC) script is used by the system, which is not supported, ignored.'
				)
			);
		}
		return undefined;
	}

	const rawProxy = pickWindowsProxyServer(proxyServer);
	const url = rawProxy ? normalizeProxyUrl(rawProxy) : undefined;
	if (!url) {
		return undefined;
	}

	return {
		noProxy: readWindowsRegistryValue('ProxyOverride')?.replaceAll(';', ','),
		source: 'the Windows system proxy',
		url: url.href,
	};
};

/**
 * Detect the proxy configured in the macOS system settings
 *
 * @private
 * @return {DeployProxySettings|undefined}
 */
const getMacSystemProxy = (): DeployProxySettings | undefined => {
	let output: string;
	try {
		output = execFileSync('scutil', ['--proxy'], {encoding: 'utf8'});
	} catch {
		return undefined;
	}

	const readValue = (name: string) => {
		return output.match(new RegExp(String.raw`^\s*${name}\s*:\s*(\S+)`, 'm'))?.[1];
	};

	const isHttpsEnabled = readValue('HTTPSEnable') === '1';
	if (!isHttpsEnabled && readValue('HTTPEnable') !== '1') {
		return undefined;
	}

	const host = readValue(isHttpsEnabled ? 'HTTPSProxy' : 'HTTPProxy');
	const port = readValue(isHttpsEnabled ? 'HTTPSPort' : 'HTTPPort');
	const url = host && port ? normalizeProxyUrl(`${host}:${port}`) : undefined;
	if (!url) {
		return undefined;
	}

	const exceptions = [...output.matchAll(/^\s*\d+\s*:\s*(\S+)\s*$/gm)].map<string>(([, exception]) => {
		return exception as string;
	});

	return {
		noProxy: exceptions.join(','),
		source: 'the macOS system proxy',
		url: url.href,
	};
};

/**
 * Detect the proxy configured in the operating system settings
 *
 * @private
 * @return {DeployProxySettings|undefined}
 */
const getSystemProxy = (): DeployProxySettings | undefined => {
	switch (process.platform) {
		case 'darwin':
			return getMacSystemProxy();
		case 'win32':
			return getWindowsSystemProxy();
		default:
			// Linux distributions have no unified way to read the proxy settings
			return undefined;
	}
};

/**
 * Split a `no_proxy` rule into host and port
 *
 * @private
 * @param {string} rule A single `no_proxy` rule
 * @return {[string, string|undefined]}
 */
const splitHostPort = (rule: string): [string, string | undefined] => {
	const portMatch = rule.match(/^\[([^\]]+)\](?::(\d+))?$/) ?? rule.match(/^([^:]+)(?::(\d+))?$/);

	return [portMatch?.[1] ?? rule, portMatch?.[2]];
};

/**
 * Check whether a host matches a `no_proxy` host pattern which may contain `*`
 *
 * @private
 * @param {string} targetHost The lowercased target hostname
 * @param {string} ruleHost The lowercased host pattern
 * @return {boolean}
 */
const matchRuleHost = (targetHost: string, ruleHost: string): boolean => {
	const pattern = ruleHost.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replaceAll('*', '.*');

	return new RegExp(String.raw`^${pattern}$`).test(targetHost);
};

/**
 * Check whether the target host should bypass the proxy
 *
 * @private
 * @param {string} targetUrl The URL to request
 * @param {string|undefined} noProxy Comma-separated bypass rules, in `NO_PROXY` format
 * @return {boolean}
 */
const isBypassedByNoProxy = (targetUrl: string, noProxy: string | undefined): boolean => {
	if (!noProxy) {
		return false;
	}

	let target: URL;
	try {
		target = new URL(targetUrl);
	} catch {
		return false;
	}

	const targetHost = target.hostname.toLowerCase();
	const targetPort = target.port || (target.protocol === 'https:' ? '443' : '80');

	for (const rawRule of noProxy.split(/[\s,;]+/)) {
		const rule = rawRule.trim().toLowerCase();
		if (!rule) {
			continue;
		}

		if (rule === '*') {
			return true;
		}
		if (rule === '<local>') {
			if (
				targetHost === 'localhost' ||
				targetHost === '::1' ||
				/^127\./.test(targetHost) ||
				!targetHost.includes('.')
			) {
				return true;
			}
			continue;
		}
		// CIDR notation is not supported
		if (rule.includes('/')) {
			continue;
		}

		const [ruleHost, rulePort] = splitHostPort(rule);
		if (rulePort && rulePort !== targetPort) {
			continue;
		}
		if (ruleHost && matchRuleHost(targetHost, ruleHost)) {
			return true;
		}
	}

	return false;
};

/**
 * Resolve the proxy used during deployment
 *
 * @param {boolean|string|undefined} [option] `true` to use the system proxy, or a proxy URL
 * @return {DeployProxySettings|undefined} `undefined` if no proxy should be used
 */
const resolveDeployProxy = (option: boolean | string | undefined = false): DeployProxySettings | undefined => {
	if (!option) {
		return undefined;
	}

	if (typeof option === 'string') {
		const url = normalizeProxyUrl(option);
		if (!url) {
			console.log(chalk.red(`✘ Invalid proxy address "${option}", the deployment will connect directly.`));
			return undefined;
		}

		return {
			noProxy: getEnvValue(NO_PROXY_ENV_NAMES),
			source: 'the proxy option',
			url: url.href,
		};
	}

	const systemProxy = getSystemProxy();
	if (systemProxy) {
		return systemProxy;
	}

	const envProxy = getEnvValue(PROXY_ENV_NAMES);
	const envUrl = envProxy ? normalizeProxyUrl(envProxy) : undefined;
	if (envUrl) {
		return {
			noProxy: getEnvValue(NO_PROXY_ENV_NAMES),
			source: 'the proxy environment variable',
			url: envUrl.href,
		};
	}

	console.log(chalk.yellow('━ No system proxy detected, the deployment will connect directly.'));

	return undefined;
};

/**
 * Convert a proxy URL into the axios proxy configuration
 *
 * @private
 * @param {string} proxyUrl The proxy URL
 * @return {NonNullable<RawRequestParams['proxy']>}
 */
const toAxiosProxyConfig = (proxyUrl: string): NonNullable<RawRequestParams['proxy']> => {
	const url = new URL(proxyUrl);
	const config: NonNullable<RawRequestParams['proxy']> = {
		host: url.hostname.replace(/^\[(.*)\]$/, '$1'),
		port: url.port ? Number(url.port) : url.protocol === 'https:' ? 443 : 80,
		protocol: url.protocol.replace(/:$/, ''),
	};

	if (url.username || url.password) {
		config.auth = {
			password: decodeURIComponent(url.password),
			username: decodeURIComponent(url.username),
		};
	}

	return config;
};

/**
 * Apply the resolved proxy to an API instance
 *
 * @param {Mwn} apiInstance The API instance to configure
 * @param {DeployProxySettings|undefined} settings The resolved proxy settings
 * @return {boolean} `false` if the request of this instance should bypass the proxy
 */
const applyDeployProxy = (apiInstance: Mwn, settings: DeployProxySettings | undefined): boolean => {
	if (!settings) {
		return false;
	}

	const {apiUrl} = apiInstance.options;
	if (apiUrl && isBypassedByNoProxy(apiUrl, settings.noProxy)) {
		return false;
	}

	apiInstance.setRequestOptions({proxy: toAxiosProxyConfig(settings.url)});

	return true;
};

/**
 * Hide the credentials in a proxy URL for logging
 *
 * @param {string} proxyUrl The proxy URL
 * @return {string}
 */
const maskProxyUrl = (proxyUrl: string): string => {
	try {
		const url = new URL(proxyUrl);
		url.password &&= '***';
		return url.href;
	} catch {
		return proxyUrl;
	}
};

export type {DeployProxySettings};
export {applyDeployProxy, maskProxyUrl, resolveDeployProxy};
