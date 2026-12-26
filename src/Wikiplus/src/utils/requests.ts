import Constants from '../utils/constants';

type RequestValue = string | number | boolean | string[] | null | undefined;
type RequestParams = Record<string, RequestValue>;

const Requests = {
	base: `${location.protocol}//${location.host}${Constants.scriptPath}/api.php`,
	async get<TResponse>(query: RequestParams): Promise<TResponse> {
		const url = new URL(Requests.base);
		for (const key of Object.keys(query)) {
			const value = query[key];
			if (Array.isArray(value)) {
				url.searchParams.append(key, value.join('|'));
			} else {
				url.searchParams.append(key, String(value));
			}
		}
		const response = await fetch(url, {
			credentials: 'same-origin',
			headers: {
				'Api-User-Agent': Constants.userAgent,
			},
		});
		const data: unknown = await response.json();
		return data as TResponse;
	},
	async post<TResponse>(payload: RequestParams): Promise<TResponse> {
		const url = new URL(Requests.base);
		const form = new FormData();
		for (const [key, value] of Object.entries(payload)) {
			if (Array.isArray(value)) {
				form.append(key, value.join('|'));
			} else {
				form.append(key, String(value));
			}
		}
		const response = await fetch(url, {
			method: 'POST',
			body: form,
			credentials: 'same-origin',
			headers: {
				'Api-User-Agent': Constants.userAgent,
			},
		});
		const data: unknown = await response.json();
		return data as TResponse;
	},
};

export type {RequestParams, RequestValue};
export default Requests;
