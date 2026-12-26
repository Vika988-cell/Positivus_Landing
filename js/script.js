// 1. Бургер-меню в шапке
const burger = document.querySelector('.header__burger');
const nav = document.querySelector('.header__nav');

if (burger && nav) {
	burger.addEventListener('click', () => {
		burger.classList.toggle('active');
		nav.classList.toggle('active');
	});
}

// 2. Аккордеон в блоке Our Working Process
const processHeaders = document.querySelectorAll('.process__header');

processHeaders.forEach(header => {
	header.addEventListener('click', () => {
		const currentItem = header.parentElement;
		const isActive = currentItem.classList.contains('active');

		document.querySelectorAll('.process__item').forEach(item => {
			item.classList.remove('active');
		});

		if (!isActive) {
			currentItem.classList.add('active');
		}
	});
});

// 3. Бесконечный плавный слайдер в блоке Testimonials
const track = document.querySelector('.testimonials__track');
const prevBtn = document.querySelector('.testimonials__arrow--prev');
const nextBtn = document.querySelector('.testimonials__arrow--next');
const dots = document.querySelectorAll('.testimonials__dot');

if (track && prevBtn && nextBtn) {
	const slidesList = Array.from(document.querySelectorAll('.testimonials__slide'));
	const totalSlides = slidesList.length;

	let currentIndex = 0;
	let isAnimating = false;

	function getOffset(positionIndex) {
		const wrapperWidth = document.querySelector('.testimonials__slider').offsetWidth;
		const slideWidth = track.children[0].offsetWidth;
		const gap = parseInt(getComputedStyle(track).gap) || 0;
		const centerOffset = (wrapperWidth - slideWidth) / 2;
		return centerOffset - positionIndex * (slideWidth + gap);
	}

	function rebuildOrder() {
		track.innerHTML = '';
		const prevIdx = (currentIndex - 1 + totalSlides) % totalSlides;
		for (let i = 0; i < totalSlides; i++) {
			track.appendChild(slidesList[(prevIdx + i) % totalSlides]);
		}
		track.style.transition = 'none';
		track.style.transform = `translateX(${getOffset(1)}px)`;
	}

	function updateDots() {
		dots.forEach((dot, i) => {
			dot.classList.toggle('active', i === currentIndex);
		});
	}

	// Запускаем при загрузке
	rebuildOrder();
	updateDots();

	function slideTo(targetIndex, direction) {
		if (isAnimating || targetIndex === currentIndex) return;
		isAnimating = true;

		const targetSlide = slidesList[targetIndex];
		currentIndex = targetIndex;
		updateDots();

		if (direction === 'next') {
			track.insertBefore(targetSlide, track.children[2]);
			track.style.transition = 'transform 0.4s ease';
			track.style.transform = `translateX(${getOffset(2)}px)`;
		} else {
			track.insertBefore(targetSlide, track.children[1]);
			track.style.transition = 'none';
			track.style.transform = `translateX(${getOffset(2)}px)`;
			// Принудительно обновляем кадр, чтобы браузер увидел сдвиг перед анимацией
			track.offsetHeight;
			track.style.transition = 'transform 0.4s ease';
			track.style.transform = `translateX(${getOffset(1)}px)`;
		}

		setTimeout(() => {
			rebuildOrder();
			isAnimating = false;
		}, 410);
	}

	// Клик вправо
	nextBtn.addEventListener('click', () => {
		const nextIdx = (currentIndex + 1) % totalSlides;
		slideTo(nextIdx, 'next');
	});

	// Клик влево
	prevBtn.addEventListener('click', () => {
		const prevIdx = (currentIndex - 1 + totalSlides) % totalSlides;
		slideTo(prevIdx, 'prev');
	});

	// Клик по звездочкам внизу
	dots.forEach((dot, targetIndex) => {
		dot.addEventListener('click', () => {
			const direction = targetIndex > currentIndex ? 'next' : 'prev';
			slideTo(targetIndex, direction);
		});
	});

	window.addEventListener('resize', rebuildOrder);
}

// 4. Интерактив формы Contact Us
const contactForm = document.querySelector('.contact__form');
const radioInputs = document.querySelectorAll('input[name="contact-type"]');
const messageField = document.querySelector('#message');
const contactStatus = document.querySelector('#contactStatus');

if (contactForm && messageField && contactStatus) {
	// Меняем подсказку в поле Message при выборе радиокнопки
	radioInputs.forEach(radio => {
		radio.addEventListener('change', () => {
			if (radio.value === 'get-quote') {
				messageField.placeholder = 'Tell us about your project, goals, and estimated budget...';
			} else {
				messageField.placeholder = 'Message';
			}
		});
	});

	// Красивая отправка формы без перезагрузки страницы
	contactForm.addEventListener('submit', (e) => {
		e.preventDefault();

		const userName = document.querySelector('#name').value.trim();
		contactStatus.textContent = userName
			? `Thank you, ${userName}! Your message has been sent.`
			: 'Thank you! Your message has been sent.';

		contactStatus.classList.add('visible');
		contactForm.reset();
		messageField.placeholder = 'Message';

		// Прячем уведомление через 4 секунды
		setTimeout(() => {
			contactStatus.classList.remove('visible');
		}, 4000);
	});
}

// 5. Интерактив формы подписки в подвале (Footer)
const footerForm = document.querySelector('.footer__form');
const footerStatus = document.querySelector('#footerStatus');

if (footerForm && footerStatus) {
	footerForm.addEventListener('submit', (e) => {
		e.preventDefault();

		footerStatus.textContent = 'Thank you for subscribing to our news!';
		footerStatus.classList.add('visible');
		footerForm.reset();

		setTimeout(() => {
			footerStatus.classList.remove('visible');
		}, 4000);
	});
}



