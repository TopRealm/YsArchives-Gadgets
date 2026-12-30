const avatarEndpoint = `${mw.config.get('wgScriptPath')}/extensions/MW-Avatar-Next/avatar.php`;

export const getAvatarUrl = (userName: string): string => {
	return `${avatarEndpoint}?user=${encodeURIComponent(userName)}&res=64`;
};
