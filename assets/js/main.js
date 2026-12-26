/*
	Based on Alpha by HTML5 UP
	html5up.net | @ajlkn
	Free for personal and commercial use under the CCA 3.0 license (html5up.net/license)
*/

(function() {

	var body = document.body,
		header = document.getElementById('header'),
		banner = document.getElementById('banner');

	// Header.
	// Transparent on top of the banner, solid once half of the banner is scrolled away.

		function updateHeader() {

			if (window.scrollY > banner.offsetHeight / 2)
				header.classList.remove('alt');
			else
				header.classList.add('alt', 'reveal');

		}

		window.addEventListener('scroll', updateHeader, { passive: true });
		window.addEventListener('resize', updateHeader);
		updateHeader();

	// Mobile menu.
	// Holds the same links as the header. CSS shows it on narrow screens only.

		var button = document.createElement('div'),
			toggle = document.createElement('a'),
			panel = document.createElement('div'),
			nav = document.createElement('nav'),
			touchStart = null;

		button.id = 'navButton';
		toggle.className = 'toggle';
		toggle.href = '#navPanel';
		toggle.setAttribute('aria-label', document.documentElement.lang === 'it' ? 'Menu' : 'Menü');
		button.appendChild(toggle);

		panel.id = 'navPanel';
		panel.appendChild(nav);

		document.querySelectorAll('#nav a').forEach(function(link) {

			var copy = document.createElement('a');

			copy.className = 'link';
			copy.href = link.getAttribute('href');
			copy.textContent = link.textContent;
			nav.appendChild(copy);

		});

		body.appendChild(button);
		body.appendChild(panel);

		function closeMenu() {
			body.classList.remove('navPanel-visible');
		}

		toggle.addEventListener('click', function(event) {
			event.preventDefault();
			body.classList.add('navPanel-visible');
		});

		// While the menu is open, a tap outside only closes it.
		// Safari on iOS needs touchend, as it sends no click for plain text and images.
			function closeFromOutside(event) {

				if (!body.classList.contains('navPanel-visible') || panel.contains(event.target))
					return;

				event.preventDefault();
				event.stopPropagation();
				closeMenu();

			}

			document.addEventListener('click', closeFromOutside, true);
			document.addEventListener('touchend', closeFromOutside, { capture: true, passive: false });

		nav.addEventListener('click', closeMenu);

		// Swipe left to close.
			panel.addEventListener('touchstart', function(event) {
				touchStart = event.touches[0];
			}, { passive: true });

			panel.addEventListener('touchmove', function(event) {

				var touch = event.touches[0];

				if (touchStart.pageX - touch.pageX > 50 && Math.abs(touchStart.pageY - touch.pageY) < 20)
					closeMenu();

			}, { passive: true });

	// Map.
	// Loads Google Maps only on request.

		var map = document.getElementById('map');

		if (map)
			map.querySelector('button').addEventListener('click', function() {

				var frame = document.createElement('iframe');

				frame.allowFullscreen = true;
				frame.tabIndex = 0;
				frame.src = map.dataset.src;
				frame.title = map.dataset.title;

				map.replaceChildren(frame);
				map.classList.add('loaded');
				frame.focus();

			});

})();
