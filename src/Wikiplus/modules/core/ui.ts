/* eslint-disable class-methods-use-this */
import Log, {WikiplusError} from '../utils/log';
import Constants from '../utils/constants';
import Notification from './notification';
import i18n from '../utils/i18n';
import {parseEditUrl} from '../utils/helpers';
import sleep from '../utils/sleep';

class UI {
	quickEditPanelVisible = false;
	scrollTop = 0;

	/**
	 * 创建居中对话框
	 *
	 * @param {string} title 窗口标题
	 * @param {string | JQuery<HTMLElement>} content 内容
	 * @param {number} width 宽度
	 * @param {() => void} callback 回调函数
	 */
	createDialogBox(
		title: string = 'Wikiplus',
		content: string | JQuery<HTMLElement> = '',
		width: number = 600,
		callback: () => void = () => {}
	): JQuery<HTMLElement> {
		if ($('.Wikiplus-InterBox').length > 0) {
			$('.Wikiplus-InterBox').each(function () {
				$(this).remove();
			});
		}
		const clientWidth = window.innerWidth;
		const clientHeight = window.innerHeight;
		const dialogWidth = Math.min(clientWidth, width);
		const dialogBox = $('<div>')
			.addClass('Wikiplus-InterBox')
			.css({
				'margin-left': clientWidth / 2 - dialogWidth / 2,
				top: $(document).scrollTop() || 0 + clientHeight * 0.2,
				display: 'none',
			})
			.append($('<div>').addClass('Wikiplus-InterBox-Header').html(title))
			.append($('<div>').addClass('Wikiplus-InterBox-Content').append(content))
			.append($('<span>').text('×').addClass('Wikiplus-InterBox-Close'));
		$('body').append(dialogBox);
		$('.Wikiplus-InterBox').width(dialogWidth);
		$('.Wikiplus-InterBox-Close').on('click', function () {
			$(this)
				.parent()
				.fadeOut('fast', () => {
					window.addEventListener('close', (window.onbeforeunload = () => undefined)); // 取消页面关闭确认
					$(this).remove();
				});
		});
		// 拖曳
		const bindDragging = (element: JQuery<HTMLElement>): void => {
			element.on('mousedown', (e) => {
				const baseX = e.clientX;
				const baseY = e.clientY;
				const baseOffsetX = element.parent().offset()?.left || 0;
				const baseOffsetY = element.parent().offset()?.top || 0;
				$(document).on('mousemove', (e) => {
					element.parent().css({
						'margin-left': baseOffsetX + e.clientX - baseX,
						top: baseOffsetY + e.clientY - baseY,
					});
				});
				$(document).on('mouseup', () => {
					element.off('mousedown');
					$(document).off('mousemove');
					$(document).off('mouseup');
					bindDragging(element);
				});
			});
		};
		bindDragging($('.Wikiplus-InterBox-Header'));
		$('.Wikiplus-InterBox').fadeIn(500);
		callback();
		return dialogBox;
	}

	/**
	 * 在搜索框左侧「更多」菜单内添加按钮
	 * Add a button in "More" menu (left of the search bar)
	 *
	 * @param {string} text 按钮名 Button text
	 * @param {string} id 按钮id Button id
	 * @return {JQuery<HTMLElement>} button
	 */
	addFunctionButton(text: string, id: string): JQuery<HTMLElement> | void {
		try {
			const button = $('<li>')
				.addClass('mw-list-item')
				.addClass('vector-tab-noicon')
				.attr('id', id)
				.append($('<a>').attr('href', 'javascript:void(0);').text(text));
			$('#p-cactions ul').append(button);
			return $(`#${id}`);
		} catch {
			Log.info(i18n.translate('cant_add_funcbtn'));
		}
	}

	/**
	 * 插入快速重定向按钮
	 *
	 * @param {() => void} onClick
	 */
	insertSimpleRedirectButton(onClick: () => void = () => {}): void {
		const button = this.addFunctionButton(i18n.translate('redirect_from'), 'Wikiplus-SR-Intro');
		if (button) {
			button.on('click', onClick);
		}
	}

	/**
	 * 插入设置面板按钮
	 *
	 * @param {() => void} onClick
	 */
	insertSettingsPanelButton(onClick: () => void = () => {}): void {
		const button = this.addFunctionButton(i18n.translate('wikiplus_settings'), 'Wikiplus-Settings-Intro');
		if (button) {
			button.on('click', (e) => {
				e.preventDefault();
				onClick();
			});
		}
	}

	/**
	 * 插入顶部快速编辑按钮
	 * Insert QuickEdit button besides page edit button.
	 *
	 * @param {OnClick} onClick
	 */
	insertTopQuickEditEntry(onClick: OnClick) {
		const topBtn = $('<li>').attr('id', 'Wikiplus-Edit-TopBtn').attr('class', 'mw-list-item');
		const topBtnLink = $('<a>')
			.attr('href', 'javascript:void(0)')
			.text(`${i18n.translate('quickedit_topbtn')}`);
		topBtn.append(topBtnLink);
		switch (Constants.skin) {
			case 'vector-2022':
				topBtn.addClass('vector-tab-noicon');
				break;

			case 'vector':
				topBtn.append($('<span>').append(topBtnLink));
				break;

			default:
		}
		$(topBtn).on('click', () => {
			onClick({
				sectionNumber: -1,
				targetPageName: Constants.currentPageName,
			});
		});
		if ($('#ca-edit').length > 0 && $('#Wikiplus-Edit-TopBtn').length === 0) {
			$('#ca-edit').after(topBtn);
		}
	}

	/**
	 * 插入段落快速编辑按钮
	 * Insert QuickEdit buttons for each section.
	 *
	 * @param {OnClick} onClick
	 */
	insertSectionQuickEditEntries(onClick: OnClick): void {
		onClick ||= () => {};
		const sectionBtn = $('<span>')
			.append($('<span>').addClass('mw-editsection-divider').text(' | '))
			.append(
				$('<a>')
					.addClass('Wikiplus-Edit-SectionBtn')
					.attr('href', 'javascript:void(0)')
					.text(i18n.translate('quickedit_sectionbtn'))
			);
		$('.mw-editsection').each(function () {
			try {
				const editURL = $(this).find("a[href*='action=edit']").first().attr('href') || '';
				const parsed = parseEditUrl(editURL, Constants.articlePath);
				if (!parsed || !parsed.section || !parsed.title) {
					throw new Error('fail_to_init_quickedit');
				}
				const sectionNumber = parsed.section;
				const sectionTargetName = parsed.title;
				const cloneNode = $(this).prev().clone();
				cloneNode.find('.mw-headline-number').remove();
				const sectionName = cloneNode.text().trim();
				const _sectionBtn = sectionBtn.clone();
				_sectionBtn.find('.Wikiplus-Edit-SectionBtn').on('click', () => {
					onClick({
						sectionNumber: Number.parseInt(sectionNumber as string, 10),
						sectionName,
						targetPageName: sectionTargetName,
					});
				});
				$(this).find('.mw-editsection-bracket').last().before(_sectionBtn);
			} catch {
				Log.error('fail_to_init_quickedit');
			}
		});
	}

	/**
	 * 插入任意链接编辑入口
	 *
	 * @param {OnClick} onClick
	 */
	insertLinkEditEntries(onClick: OnClick): void {
		onClick ||= () => {};
		$('#mw-content-text a.external').each(function () {
			const url = $(this).attr('href') || '';
			const parsed = parseEditUrl(url, Constants.articlePath);
			if (
				parsed &&
				parsed.origin === location.origin &&
				parsed['action'] === 'edit' &&
				parsed['title'] !== undefined &&
				parsed['section'] !== 'new'
			) {
				$(this).after(
					$('<a>')
						.attr({
							href: 'javascript:void(0)',
							class: 'Wikiplus-Edit-EveryWhereBtn',
						})
						.text(`(${i18n.translate('quickedit_sectionbtn')})`)
						.on('click', () => {
							onClick({
								targetPageName: parsed['title'] as string,
								sectionNumber: Number.parseInt(parsed['section'] as string, 10) ?? -1,
							});
						})
				);
			}
		});
	}

	showQuickEditPanel({
		title = '',
		content = '',
		summary = '',
		onBack = () => {},
		onParse = async () => {},
		onEdit = async () => {},
		escExit = false,
	}: {
		title: string;
		content: string;
		summary: string;
		onBack: () => void;
		onParse: (wikitext: string) => Promise<string | void>;
		onEdit: (arg0: {summary: string; content: string; isMinorEdit: boolean}) => Promise<void>;
		escExit: boolean;
	}): void {
		const self = this;
		this.scrollTop = $(document).scrollTop() || 0;
		if (this.quickEditPanelVisible) {
			this.hideQuickEditPanel();
		}
		this.quickEditPanelVisible = true;
		// 防止手滑关闭页面
		window.addEventListener('close', (window.onbeforeunload = () => `${i18n.translate('onclose_confirm')}`));
		const isNewPage = $('.noarticletext').length > 0;
		// DOM 定义开始
		const backBtn = $('<span>')
			.attr('id', 'Wikiplus-Quickedit-Back')
			.addClass('Wikiplus-Btn')
			.text(`${i18n.translate('back')}`); // 返回按钮
		const jumpBtn = $('<span>')
			.attr('id', 'Wikiplus-Quickedit-Jump')
			.addClass('Wikiplus-Btn')
			.append(
				$('<a>')
					.attr('href', '#Wikiplus-Quickedit')
					.text(`${i18n.translate('goto_editbox')}`)
			); // 到编辑框
		const inputBox = $('<textarea>').attr('id', 'Wikiplus-Quickedit'); // 主编辑框
		const previewBox = $('<div>').attr('id', 'Wikiplus-Quickedit-Preview-Output'); // 预览输出
		const summaryBox = $('<input>')
			.attr('id', 'Wikiplus-Quickedit-Summary-Input')
			.attr('placeholder', `${i18n.translate('summary_placehold')}`); // 编辑摘要输入
		const editSubmitBtn = $('<button>')
			.attr('id', 'Wikiplus-Quickedit-Submit')
			.text(`${i18n.translate(isNewPage ? 'publish_page' : 'publish_change')}(Ctrl+S)`); // 提交按钮
		const previewSubmitBtn = $('<button>')
			.attr('id', 'Wikiplus-Quickedit-Preview-Submit')
			.text(`${i18n.translate('preview')}`); // 预览按钮
		const isMinorEdit = $('<div>')
			.append($('<input>').attr({type: 'checkbox', id: 'Wikiplus-Quickedit-MinorEdit'}))
			.append(
				$('<label>')
					.attr('for', 'Wikiplus-Quickedit-MinorEdit')
					.text(`${i18n.translate('mark_minoredit')}(Ctrl+Shift+S)`)
			)
			.css({margin: '5px 5px 5px -3px', display: 'inline'});
		// DOM定义结束
		const editBody = $('<div>').append(
			backBtn,
			jumpBtn,
			previewBox,
			inputBox,
			summaryBox,
			$('<br>'),
			isMinorEdit,
			editSubmitBtn,
			previewSubmitBtn
		);
		this.createDialogBox(title, editBody, 1000, () => {
			$('#Wikiplus-Quickedit').val(content);
			$('#Wikiplus-Quickedit-Summary-Input').val(summary);
		});
		// Back
		$('#Wikiplus-Quickedit-Back').on('click', onBack);
		// Preview
		$('#Wikiplus-Quickedit-Preview-Submit').on('click', async function () {
			const preloadBanner = $('<div>')
				.addClass('Wikiplus-Banner')
				.text(`${i18n.translate('loading_preview')}`);
			const wikiText = $('#Wikiplus-Quickedit').val();
			$(this).attr('disabled', 'disabled');
			$('#Wikiplus-Quickedit-Preview-Output').fadeOut(100, () => {
				$('#Wikiplus-Quickedit-Preview-Output').html('').append(preloadBanner);
				$('#Wikiplus-Quickedit-Preview-Output').fadeIn(100);
			});
			$('html, body').animate({scrollTop: self.scrollTop}, 200); //返回顶部
			const result = await onParse(wikiText as string);
			$('#Wikiplus-Quickedit-Preview-Output').fadeOut('100', () => {
				$('#Wikiplus-Quickedit-Preview-Output').html(`<hr><div class="mw-body-content">${result}</div><hr>`);
				$('#Wikiplus-Quickedit-Preview-Output').fadeIn('100');
				$('#Wikiplus-Quickedit-Preview-Submit').prop('disabled', false);
			});
		});
		// Edit
		$('#Wikiplus-Quickedit-Submit').on('click', async () => {
			const timer = Date.now();
			const editBanner = $('<div>')
				.addClass('Wikiplus-Banner')
				.text(`${i18n.translate('submitting_edit')}`);
			const payload = {
				summary: $('#Wikiplus-Quickedit-Summary-Input').val() as string,
				content: $('#Wikiplus-Quickedit').val() as string,
				isMinorEdit: $('#Wikiplus-Quickedit-MinorEdit').is(':checked') as boolean,
			};
			// 准备编辑 禁用按钮 执行动画
			$('#Wikiplus-Quickedit-Submit,#Wikiplus-Quickedit,#Wikiplus-Quickedit-Preview-Submit').attr(
				'disabled',
				'disabled'
			);
			$('html, body').animate({scrollTop: self.scrollTop}, 200);
			$('#Wikiplus-Quickedit-Preview-Output').fadeOut(100, () => {
				$('#Wikiplus-Quickedit-Preview-Output').html('').append(editBanner);
				$('#Wikiplus-Quickedit-Preview-Output').fadeIn(100);
			});
			try {
				await onEdit(payload);
				const useTime = Date.now() - timer;
				$('#Wikiplus-Quickedit-Preview-Output')
					.find('.Wikiplus-Banner')
					.css('background', 'rgba(6, 239, 92, 0.44)');
				$('#Wikiplus-Quickedit-Preview-Output')
					.find('.Wikiplus-Banner')
					.text(`${i18n.translate('edit_success', [useTime.toString()])}`);
				window.addEventListener('close', (window.onbeforeunload = () => undefined)); // 取消页面关闭确认
				setTimeout(() => {
					location.reload();
				}, 500);
			} catch (error) {
				console.log(error);
				$('.Wikiplus-Banner').css('background', 'rgba(218, 142, 167, 0.65)');
				$('.Wikiplus-Banner').html((error as WikiplusError).message);
			} finally {
				$('#Wikiplus-Quickedit-Submit,#Wikiplus-Quickedit,#Wikiplus-Quickedit-Preview-Submit').prop(
					'disabled',
					false
				);
			}
		});
		// Ctrl+S提交 Ctrl+Shift+S小编辑
		$('#Wikiplus-Quickedit,#Wikiplus-Quickedit-Summary-Input,#Wikiplus-Quickedit-MinorEdit').on('keydown', (e) => {
			if (e.ctrlKey && e.which === 83) {
				if (e.shiftKey) {
					$('#Wikiplus-Quickedit-MinorEdit').trigger('click');
				}
				$('#Wikiplus-Quickedit-Submit').trigger('click');
				e.preventDefault();
				e.stopPropagation();
			}
		});
		// Esc退出
		if (escExit) {
			$(document).on('keydown', (e) => {
				if (e.which === 27) {
					$('#Wikiplus-Quickedit-Back').trigger('click');
				}
			});
		}
	}

	hideQuickEditPanel() {
		this.quickEditPanelVisible = false;
		$('.Wikiplus-InterBox').fadeOut('fast', () => {
			window.addEventListener('close', (window.onbeforeunload = () => undefined)); // 取消页面关闭确认
			$(this).remove();
		});
	}

	/**
	 * 显示快速重定向弹窗
	 *
	 * @param {Object} param
	 * @param {OnEdit} param.onEdit
	 * @param {OnSuccess} param.onSuccess
	 */
	showSimpleRedirectPanel({onEdit = async () => {}, onSuccess = () => {}}: {onEdit?: OnEdit; onSuccess?: OnSuccess}) {
		const input = $('<input>').addClass('Wikiplus-InterBox-Input').attr('id', 'Wikiplus-SR-Title');
		const summaryInputTitle = $('<p>').text(i18n.translate('redirect_summary_desc'));
		const summaryInput = $('<input>').addClass('Wikiplus-InterBox-Input').attr('id', 'Wikiplus-SR-Summary');
		const applyBtn = $('<div>')
			.addClass('Wikiplus-InterBox-Btn')
			.attr('id', 'Wikiplus-SR-Apply')
			.text(i18n.translate('submit'));
		const cancelBtn = $('<div>')
			.addClass('Wikiplus-InterBox-Btn')
			.attr('id', 'Wikiplus-SR-Cancel')
			.text(i18n.translate('cancel'));
		const continueBtn = $('<div>')
			.addClass('Wikiplus-InterBox-Btn')
			.attr('id', 'Wikiplus-SR-Continue')
			.text(i18n.translate('continue'));
		const content = $('<div>')
			.append(input)
			.append(summaryInputTitle)
			.append(summaryInput)
			.append($('<hr>'))
			.append(applyBtn)
			.append(cancelBtn); // 拼接
		const dialog = this.createDialogBox(i18n.translate('redirect_desc'), content, 600);
		applyBtn.on('click', async () => {
			const title = $('#Wikiplus-SR-Title').val() as string;
			const summary = $('#Wikiplus-SR-Summary').val() as string;
			$('.Wikiplus-InterBox-Content').html(
				`<div class="Wikiplus-Banner">${i18n.translate('submitting_edit')}</div>`
			);
			try {
				await onEdit({
					title,
					summary,
					forceOverwrite: false,
				});
				$('.Wikiplus-Banner').text(i18n.translate('redirect_saved'));
				this.hideSimpleRedirectPanel(dialog);
				onSuccess({title});
			} catch (error) {
				$('.Wikiplus-Banner').css('background', 'rgba(218, 142, 167, 0.65)');
				$('.Wikiplus-Banner').text((error as WikiplusError).message);
				if ((error as WikiplusError).code === 'articleexists') {
					$('.Wikiplus-InterBox-Content').append($('<hr>')).append(continueBtn).append(cancelBtn);
					cancelBtn.on('click', () => {
						this.hideSimpleRedirectPanel(dialog);
					});
					continueBtn.on('click', async () => {
						$('.Wikiplus-InterBox-Content').html(
							`<div class="Wikiplus-Banner">${i18n.translate('submitting_edit')}</div>`
						);
						try {
							await onEdit({
								title,
								summary,
								forceOverwrite: true,
							});
							$('.Wikiplus-Banner').text(i18n.translate('redirect_saved'));
							this.hideSimpleRedirectPanel(dialog);
							onSuccess({title});
						} catch (error) {
							$('.Wikiplus-Banner').css('background', 'rgba(218, 142, 167, 0.65)');
							$('.Wikiplus-Banner').text((error as WikiplusError).message);
						}
					});
				}
			}
		});
		cancelBtn.on('click', () => {
			this.hideSimpleRedirectPanel(dialog);
		});
	}

	/**
	 * 隐藏快速重定向弹窗
	 *
	 * @param {JQuery<HTMLElement>} dialog
	 */
	hideSimpleRedirectPanel(dialog: JQuery<HTMLElement> = $('body')) {
		dialog.find('.Wikiplus-InterBox-Close').trigger('click');
	}

	showSettingsPanel({
		onSubmit = () => {},
	}: {
		onSubmit?: (arg0: {settings: string}) => void;
	} = {}) {
		const input = $('<textarea>').attr('id', 'Wikiplus-Setting-Input').attr('rows', '10');
		const applyBtn = $('<div>')
			.addClass('Wikiplus-InterBox-Btn')
			.attr('id', 'Wikiplus-Setting-Apply')
			.text(i18n.translate('submit'));
		const cancelBtn = $('<div>')
			.addClass('Wikiplus-InterBox-Btn')
			.attr('id', 'Wikiplus-Setting-Cancel')
			.text(i18n.translate('cancel'));
		const content = $('<div>').append(input).append($('<hr>')).append(applyBtn).append(cancelBtn); // 拼接

		const dialog = this.createDialogBox(i18n.translate('wikiplus_settings_desc'), content, 600, () => {
			if (localStorage['Wikiplus_Settings']) {
				$('#Wikiplus-Setting-Input').val(localStorage['Wikiplus_Settings']);
				try {
					const settings = JSON.parse(localStorage['Wikiplus_Settings']);
					$('#Wikiplus-Setting-Input').val(JSON.stringify(settings, null, 2));
				} catch {
					// ignore
				}
			} else {
				$('#Wikiplus-Setting-Input').attr('placeholder', i18n.translate('wikiplus_settings_placeholder'));
			}
		});
		applyBtn.on('click', async () => {
			const savedBanner = $('<div>').addClass('Wikiplus-Banner').text(i18n.translate('wikiplus_settings_saved'));
			const settings = $('#Wikiplus-Setting-Input').val() as string;
			try {
				onSubmit({settings});
				$('.Wikiplus-InterBox-Content').html('').append(savedBanner);
				await sleep(1500);
				this.hideSettingsPanel(dialog);
			} catch {
				Notification.error(i18n.translate('wikiplus_settings_grammar_error'));
			}
		});
		cancelBtn.on('click', () => {
			this.hideSettingsPanel(dialog);
		});
	}

	hideSettingsPanel(dialog = $('body')) {
		dialog.find('.Wikiplus-InterBox-Close').trigger('click');
	}

	bindPreloadEvents(onPreload: {(arg0: {sectionNumber: number}): void}) {
		$('#toc')
			.find('a')
			.each((i) => {
				$(this).on('mouseover', () => {
					$(this).off('mouseover');
					onPreload({
						sectionNumber: i + 1,
					});
				});
			});
	}
}

export default new UI();
