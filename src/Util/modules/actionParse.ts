/**
 * `action=parse` only gained the `parser` parameter in MediaWiki 1.45.
 *
 * LC-sensitive callers want the legacy parser output during the Parsoid
 * transition, but on 1.43/1.44 the default parser is still the legacy one and
 * sending an unknown `parser` parameter would be incorrect. Only add it on
 * versions that actually support the parameter.
 */
type ActionParseParserParams = {parser?: 'legacy'};
type GetLegacyParserParams = () => ActionParseParserParams;

const getLegacyParserParams: GetLegacyParserParams = () => {
	const version = mw.config.get('wgVersion');
	const match = /^(\d+)\.(\d+)/.exec(version);
	if (!match) {
		return {};
	}

	const major = Number(match[1] ?? 0);
	const minor = Number(match[2] ?? 0);
	return major > 1 || (major === 1 && minor >= 45) ? {parser: 'legacy'} : {};
};

export {type ActionParseParserParams, type GetLegacyParserParams, getLegacyParserParams};
