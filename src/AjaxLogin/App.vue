<script setup lang="ts">
import {CdxCheckbox, CdxDialog, CdxTextInput} from '@wikimedia/codex';
import {type ClientLoginParams, api} from './modules/api';
import {nextTick, ref, watch} from 'vue';
import {generateSvgDataUrl} from 'ext.gadget.Util';
import {getMessage} from './modules/i18n';
import qqLogoSvg from './images/SimpleIconsQq.svg';
import {queryLoginToken} from './modules/util/queryLoginToken';
import {redirectOriginLoginPage} from './modules/util/redirectOriginLoginPage';
import {showError} from './modules/util/showError';
import {toastify} from 'ext.gadget.Toastify';
defineOptions({inheritAttrs: false});

const props = defineProps<{
	initialAgreeTos: boolean;
	initialToastifyInstance: ToastifyInstance;
	onClose: () => void;
}>();

let toastifyInstance: ToastifyInstance = props.initialToastifyInstance;
let loginToken = '';

const open = ref(true);
const confirmOpen = ref(false);
const promptOpen = ref(false);
const promptIsRetype = ref(false);
const promptValue = ref('');
const promptBox = ref<HTMLDivElement>();
const username = ref('');
const password = ref('');
const agreeTos = ref(props.initialAgreeTos);
const keepLogin = ref(false);

// Check whether QQConnect is available (its AppId is public in extension.json)
const hasQqConnect: boolean = Boolean(mw.config.get('wgQQConnectAppId'));
const passwordResetUrl: string = mw.util.getUrl('Special:PasswordReset');
// QQ login element — conditionally included when QQConnect is available.
// Links to Special:Userlogin (not Special:QQConnectLogin directly) so that
// the AuthManager login flow is properly initiated.  This ensures secondary
// authentication providers (e.g. OATHAuth / 2FA) are handled correctly
// through Special:Userlogin's native form continuation mechanism.
const qqLoginUrl: string = `${mw.util.getUrl('Special:Userlogin')}?returnto=${encodeURIComponent(location.href)}`;
const qqIconDataUrl: string = generateSvgDataUrl(qqLogoSvg as string);
const htmlTosLabel: string = getMessage('help for I agree with the relevant terms');
const htmlDoubleCheck: string = getMessage('DoubleCheckAgreedOrNot');

let promptResolve: ((value: string | null) => void) | undefined;

const prompt = (retypePassword: boolean): Promise<string | null> =>
	new Promise((resolve) => {
		promptResolve = resolve;
		promptIsRetype.value = retypePassword;
		promptValue.value = '';
		promptOpen.value = true;
	});

const settlePrompt = (value: string | null): void => {
	promptOpen.value = false;
	const resolve = promptResolve;
	promptResolve = undefined;
	resolve?.(value);
};

watch(promptOpen, async (isOpen): Promise<void> => {
	if (isOpen) {
		await nextTick();
		promptBox.value?.querySelector('input')?.focus();
	}
});

const closeAll = (): void => {
	open.value = false;
	confirmOpen.value = false;
	promptOpen.value = false;
	props.onClose();
};

const cancel = (): void => {
	toastifyInstance.hideToast();
	closeAll();
};

// The legacy flow rebuilt the dialog from scratch on validation failure,
// which cleared the inputs; mirror that by resetting the fields here.
const reopenLogin = (isAgreeTos: boolean): void => {
	username.value = '';
	password.value = '';
	agreeTos.value = isAgreeTos;
	confirmOpen.value = false;
	promptOpen.value = false;
	open.value = true;
};

const isFill = (): boolean => username.value.trim() !== '' && password.value.trim() !== '';

const login = async ({loginContinue = false, retypePassword = false} = {}): Promise<void> => {
	try {
		if (!loginContinue) {
			({loginToken, toastifyInstance} = await queryLoginToken(toastifyInstance));
		}

		const params: ClientLoginParams = {
			action: 'clientlogin',
			format: 'json',
			formatversion: '2',
			logintoken: loginToken,
			loginreturnurl: location.href,
			username: username.value,
			password: password.value,
		};
		if (keepLogin.value) {
			params.rememberMe = true;
		}
		if (loginContinue || retypePassword) {
			delete params.loginreturnurl;
			delete params.username;
			delete params.password;
			params.logincontinue = true;

			const value: string | null = await prompt(retypePassword);

			toastifyInstance.hideToast();

			if (value === null) {
				toastify(
					{
						text: getMessage('Login cancelled'),
					},
					'info'
				);
				closeAll();

				return;
			} else if (value === '') {
				if (retypePassword) {
					toastifyInstance = toastify(
						{
							text: getMessage('EmptyPassword'),
							duration: -1,
						},
						'warning'
					);
					void login({
						retypePassword: true,
					});
				} else {
					toastifyInstance = toastify(
						{
							text: getMessage('Empty2FA'),
							duration: -1,
						},
						'warning'
					);
					void login({
						loginContinue: true,
					});
				}

				return;
			}

			if (retypePassword) {
				params.password = value;
				params.retype = value;
			} else {
				params.OATHToken = value;
			}
		}

		toastifyInstance.hideToast();
		toastifyInstance = toastify(
			{
				text: getMessage('Logging in'),
			},
			'info'
		);

		const response = (await api.post(params)) as {
			clientlogin: {
				status?: string;
				messagecode?: string;
			};
		};

		toastifyInstance.hideToast();

		if (response['clientlogin']?.status === 'PASS') {
			toastify(
				{
					text: getMessage('Login succeed'),
				},
				'success'
			);
			location.reload();
		} else if (response['clientlogin']?.messagecode) {
			const {messagecode} = response['clientlogin'];
			switch (messagecode) {
				case 'login-throttled':
					toastifyInstance = toastify(
						{
							text: getMessage('TooFrequent'),
							duration: -1,
						},
						'error'
					);
					break;
				case 'oathauth-auth-ui':
					void login({
						loginContinue: true,
					});
					break;
				case 'oathauth-login-failed':
					toastifyInstance = toastify(
						{
							text: getMessage('Invalid 2FA verification code'),
							duration: -1,
						},
						'warning'
					);
					void login({
						loginContinue: true,
					});
					break;
				case 'resetpass-temp-emailed':
					toastifyInstance = toastify(
						{
							text: getMessage('New password is required'),
							duration: -1,
						},
						'warning'
					);
					void login({
						retypePassword: true,
					});
					break;
				case 'wrongpassword':
					toastifyInstance = toastify(
						{
							text: getMessage('Invalid username or password'),
							duration: -1,
						},
						'warning'
					);
					reopenLogin(false);
					break;
				default:
					toastify(
						{
							text: getMessage('Unexpected API response').replace('$1', messagecode),
							close: true,
							duration: -1,
						},
						'error'
					);
					void redirectOriginLoginPage();
			}
		}
	} catch (error) {
		showError(error, toastifyInstance);
		void redirectOriginLoginPage();
	}
};

const check = (): void => {
	toastifyInstance.hideToast();

	if (!agreeTos.value) {
		open.value = false;
		confirmOpen.value = true;
		return;
	}

	if (!isFill()) {
		toastifyInstance = toastify(
			{
				text: getMessage('EmptyUsernameOrPassword'),
				duration: -1,
			},
			'info'
		);
		reopenLogin(true);
		return;
	}

	open.value = false;
	void login();
};

const acceptConfirm = (): void => {
	agreeTos.value = true;
	confirmOpen.value = false;

	if (!isFill()) {
		toastifyInstance = toastify(
			{
				text: getMessage('EmptyUsernameOrPassword'),
				duration: -1,
			},
			'info'
		);
		reopenLogin(true);
		return;
	}

	void login();
};

const cancelConfirm = (): void => {
	confirmOpen.value = false;
	toastifyInstance = toastify(
		{
			text: getMessage('AgreedOrNot'),
			duration: -1,
		},
		'info'
	);
	reopenLogin(false);
};

// Intercept QQ login click: require ToS agreement before redirecting
const onQqClick = (event: MouseEvent): void => {
	if (!agreeTos.value) {
		event.preventDefault();
		toastifyInstance = toastify(
			{
				text: getMessage('AgreedOrNot'),
				duration: -1,
			},
			'info'
		);
	}
};
</script>

<template>
	<cdx-dialog
		v-model:open="open"
		:title="getMessage('Login')"
		:use-close-button="true"
		:primary-action="{label: getMessage('Login'), actionType: 'progressive'}"
		:default-action="{label: getMessage('Cancel')}"
		@primary="check"
		@default="cancel"
		@update:open="$event === false && cancel()"
	>
		<div class="ajax-login__body">
			<div class="ajax-login__inputs">
				<cdx-text-input v-model="username" :placeholder="getMessage('Username')" />
				<cdx-text-input
					v-model="password"
					input-type="password"
					:placeholder="getMessage('Password')"
					@keydown.enter="check"
				/>
			</div>
			<div class="ajax-login__forgot">
				<a :href="passwordResetUrl" :title="getMessage('Reset password')">{{
					getMessage('Forgot password?')
				}}</a>
			</div>
			<cdx-checkbox v-model="keepLogin">{{ getMessage('Keep me logged in') }}</cdx-checkbox>
			<p class="ajax-login__help">{{ getMessage('SelectedOrNot') }}</p>
			<cdx-checkbox v-model="agreeTos">{{ getMessage('I agree with the relevant terms') }}</cdx-checkbox>
			<!-- eslint-disable-next-line vue/no-v-html -->
			<span class="ajax-login__tos" v-html="htmlTosLabel"></span>
			<div v-if="hasQqConnect" class="ajax-login__qq">
				<span class="ajax-login__or">{{ getMessage('Or') }}</span>
				<a
					:href="qqLoginUrl"
					:title="getMessage('QQ login description')"
					class="ajax-login__qq-button"
					@click="onQqClick"
				>
					<img :src="qqIconDataUrl" alt="QQ" width="20" height="20" />
					{{ getMessage('Login with QQ') }}
				</a>
			</div>
		</div>
	</cdx-dialog>
	<cdx-dialog
		v-model:open="confirmOpen"
		:title="getMessage('Login')"
		:hide-title="true"
		:use-close-button="true"
		:primary-action="{label: getMessage('I agree'), actionType: 'progressive'}"
		:default-action="{label: getMessage('Cancel')}"
		@primary="acceptConfirm"
		@default="cancelConfirm"
		@update:open="$event === false && cancelConfirm()"
	>
		<!-- eslint-disable-next-line vue/no-v-html -->
		<span v-html="htmlDoubleCheck"></span>
	</cdx-dialog>
	<cdx-dialog
		v-model:open="promptOpen"
		:title="promptIsRetype ? getMessage('Enter password') : getMessage('Enter 2FA verification code')"
		:use-close-button="true"
		@update:open="$event === false && settlePrompt(null)"
	>
		<div ref="promptBox" @keydown.enter="settlePrompt(promptValue)">
			<cdx-text-input
				v-model="promptValue"
				:placeholder="promptIsRetype ? getMessage('New password') : getMessage('6-digit number')"
			/>
		</div>
	</cdx-dialog>
</template>

<style scoped lang="less">
.ajax-login__body {
	display: flex;
	flex-direction: column;
	gap: 0.4rem;
	min-width: min(85vw, 20rem);
}

.ajax-login__inputs {
	display: flex;
	flex-direction: column;
	gap: 6px;
	padding: 6px 0;
}

.ajax-login__forgot {
	text-align: right;
}

.ajax-login__help {
	font-size: 90%;
	margin: 0;
	text-align: justify;
}

.ajax-login__tos {
	display: block;
	font-size: 90%;
	text-align: justify;
}

.ajax-login__qq {
	text-align: center;
}

.ajax-login__or {
	color: #72777d;
	display: block;
	margin: 4px 0;
}

.ajax-login__qq-button {
	align-items: center;
	background-color: #12b7f5;
	border: 1px solid #12b7f5;
	border-radius: 2px;
	color: #fff;
	cursor: pointer;
	display: inline-flex;
	font-size: 1em;
	font-weight: bold;
	gap: 6px;
	line-height: 1.42857143;
	padding: 5px 12px;
	text-decoration: none;
	white-space: nowrap;
}
</style>
