/* eslint-disable class-methods-use-this */
type NotificationCallback = (ele: JQuery<HTMLElement>) => void;

class Notification {
	constructor() {
		this.init();
	}
	init(): void {
		$('body').append('<div id="MoeNotification"></div>');
	}
	display(text = '喵~', type = 'success', callback: NotificationCallback = () => {}): void {
		$('#MoeNotification').append(
			$('<div>')
				.addClass('MoeNotification-notice')
				.addClass(`MoeNotification-notice-${type}`)
				.append(`<span>${text}</span>`)
		);
		$('#MoeNotification').find('.MoeNotification-notice').last().fadeIn(300);
		this.bind();
		this.clear();
		if (callback && typeof callback === 'function') {
			callback($('#MoeNotification').find('.MoeNotification-notice').last());
		}
	}
	bind() {
		const self = this;
		$('.MoeNotification-notice').on('mouseover', function () {
			self.slideLeft($(this));
		});
	}
	success(text: string, callback?: NotificationCallback): void {
		this.display(text, 'success', callback);
	}
	warning(text: string, callback?: NotificationCallback): void {
		this.display(text, 'warning', callback);
	}
	error(text: string, callback?: NotificationCallback): void {
		this.display(text, 'error', callback);
	}
	clear(): void {
		if ($('.MoeNotification-notice').length >= 10) {
			$('#MoeNotification')
				.children()
				.first()
				.fadeOut(150, function () {
					$(this).remove();
				});
			setTimeout(this.clear, 300);
		}
	}
	empty(f?: NotificationCallback): void {
		$('.MoeNotification-notice').each(function (i) {
			if (f && typeof f === 'function') {
				const ele = $(this);
				setTimeout(function () {
					f(ele);
				}, 200 * i);
			} else {
				$(this)
					.delay(i * 200)
					.fadeOut('fast', function () {
						$(this).remove();
					});
			}
		});
	}
	slideLeft(ele: JQuery<HTMLElement>, speed = 150): void {
		ele.css('position', 'relative');
		ele.animate(
			{
				left: '-200%',
			},
			speed,
			function () {
				$(this).fadeOut('fast', function () {
					$(this).remove();
				});
			}
		);
	}
}

export default new Notification();
