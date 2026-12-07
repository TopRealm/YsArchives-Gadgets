import {type RemoteNotices, queryApi} from './util/queryApi';
import {unwrapSections} from 'ext.gadget.Util';

type ApiResponse = {
	parse: {
		text?: string;
	};
};

const loadRemoteNotices = async (): Promise<RemoteNotices> => {
	const response: Awaited<ReturnType<typeof queryApi>> = await queryApi();
	const responseParse = response['parse'] as ApiResponse['parse'];

	if (!responseParse?.text) {
		return {};
	}

	// 剥离 Parsoid 的 <section> 包装，避免影响通告样式与插入后的结构
	const $container: JQuery = $('<div>').html(responseParse.text);
	unwrapSections($container[0]!);
	const $remoteNotice = $container.find('ul.sitents');
	if (!$remoteNotice) {
		return {};
	}

	const $remoteNotices: NonNullable<RemoteNotices['$notices']> = $remoteNotice;

	const $notices: JQuery = $remoteNotices.find('li');
	const remoteNoticesVersion: NonNullable<RemoteNotices['version']> = (
		$remoteNotices.data('asn-version') as number
	).toString();

	return {
		$notices,
		version: remoteNoticesVersion,
	};
};

export {loadRemoteNotices};
