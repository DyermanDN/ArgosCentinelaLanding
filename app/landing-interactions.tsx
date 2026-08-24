'use client';

import 'flag-icons/css/flag-icons.min.css';
import { getCountries, getCountryCallingCode } from 'libphonenumber-js/min';
import { useEffect } from 'react';

export function LandingInteractions() {
  useEffect(() => {
    const cleanups: Array<() => void> = [];
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealElements = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];

    if (!reduceMotion && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
      revealElements.forEach((element, index) => {
        element.style.transitionDelay = `${Math.min((index % 4) * 65, 195)}ms`;
        observer.observe(element);
      });
      cleanups.push(() => observer.disconnect());
    } else {
      revealElements.forEach((element) => element.classList.add('in'));
    }

    document.querySelectorAll<HTMLButtonElement>('.faq-q').forEach((button) => {
      button.setAttribute('aria-expanded', 'false');
      const onClick = () => {
        const item = button.closest('.faq-item');
        const shouldOpen = !item?.classList.contains('active');
        document.querySelectorAll('.faq-item').forEach((faq) => {
          faq.classList.remove('active');
          faq.querySelector('.faq-q')?.setAttribute('aria-expanded', 'false');
        });
        if (item && shouldOpen) {
          item.classList.add('active');
          button.setAttribute('aria-expanded', 'true');
        }
      };
      button.addEventListener('click', onClick);
      cleanups.push(() => button.removeEventListener('click', onClick));
    });

    document.querySelectorAll<HTMLElement>('.problem-card,.module-card,.faq-item').forEach((card) => {
      const onPointerMove = (event: PointerEvent) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
        card.style.setProperty('--my', `${event.clientY - rect.top}px`);
      };
      card.addEventListener('pointermove', onPointerMove);
      cleanups.push(() => card.removeEventListener('pointermove', onPointerMove));
    });

    const glow = document.querySelector<HTMLElement>('.cursor-glow');
    if (glow && window.matchMedia('(pointer:fine)').matches) {
      const onPointerMove = (event: PointerEvent) => {
        glow.style.left = `${event.clientX}px`;
        glow.style.top = `${event.clientY}px`;
      };
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      cleanups.push(() => window.removeEventListener('pointermove', onPointerMove));
    }

    const heroProduct = document.querySelector<HTMLElement>('.badge');
    const badgeWrap = document.querySelector<HTMLElement>('.badge-wrap');
    if (heroProduct && badgeWrap && window.matchMedia('(pointer:fine)').matches && !reduceMotion) {
      let tiltFrame = 0;

      const startTilt = () => {
        heroProduct.classList.add('is-tilting');
        heroProduct.style.animation = 'none';
      };

      const tiltProduct = (event: PointerEvent) => {
        const rect = badgeWrap.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;

        cancelAnimationFrame(tiltFrame);
        tiltFrame = requestAnimationFrame(() => {
          heroProduct.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 10}deg) rotateZ(${x * 1.8}deg) translate3d(${x * 8}px, ${y * 6 - 4}px, 24px) scale(1.025)`;
        });
      };

      const resetProduct = () => {
        cancelAnimationFrame(tiltFrame);
        heroProduct.classList.remove('is-tilting');
        heroProduct.style.transform = '';
        heroProduct.style.animation = '';
      };

      badgeWrap.addEventListener('pointerenter', startTilt);
      badgeWrap.addEventListener('pointermove', tiltProduct);
      badgeWrap.addEventListener('pointerleave', resetProduct);
      cleanups.push(() => {
        cancelAnimationFrame(tiltFrame);
        badgeWrap.removeEventListener('pointerenter', startTilt);
        badgeWrap.removeEventListener('pointermove', tiltProduct);
        badgeWrap.removeEventListener('pointerleave', resetProduct);
      });
    }

    const toggle = document.querySelector<HTMLButtonElement>('.nav-toggle');
    const navLinks = document.querySelector<HTMLElement>('.nav-links');
    if (toggle && navLinks) {
      const closeMenu = () => {
        navLinks.classList.remove('mobile-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.textContent = '☰';
      };
      const toggleMenu = () => {
        const isOpen = navLinks.classList.toggle('mobile-open');
        toggle.setAttribute('aria-expanded', String(isOpen));
        toggle.textContent = isOpen ? '×' : '☰';
      };
      toggle.addEventListener('click', toggleMenu);
      navLinks.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
      cleanups.push(() => {
        toggle.removeEventListener('click', toggleMenu);
        navLinks.querySelectorAll('a').forEach((link) => link.removeEventListener('click', closeMenu));
      });
    }

    const navAnchors = [...document.querySelectorAll<HTMLAnchorElement>('.nav-links a[href^="#"]')];
    const sections = [...document.querySelectorAll<HTMLElement>('section[id]')];
    if ('IntersectionObserver' in window) {
      const navObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navAnchors.forEach((anchor) => anchor.classList.toggle('active', anchor.hash === id));
          }
        });
      }, { rootMargin: '-35% 0px -55% 0px' });
      sections.forEach((section) => navObserver.observe(section));
      cleanups.push(() => navObserver.disconnect());
    }

    const phoneInput = document.querySelector<HTMLInputElement>('input[name="phone"]');
    const countrySelect = document.querySelector<HTMLSelectElement>('select[name="country"]');
    if (phoneInput && countrySelect) {
      const countryCompact = countrySelect.closest<HTMLElement>('.country-compact');
      const countryFace = countryCompact?.querySelector<HTMLElement>('.country-select-face');
      const flagVisual = countryCompact?.querySelector<HTMLElement>('.country-flag-visual');
      const regionNames = new Intl.DisplayNames(['es'], { type: 'region' });

      const countries = getCountries()
        .map((countryCode) => ({
          countryCode,
          name: regionNames.of(countryCode) ?? countryCode,
          dialCode: `+${getCountryCallingCode(countryCode)}`,
        }))
        .sort((first, second) => {
          if (first.countryCode === 'PE') return -1;
          if (second.countryCode === 'PE') return 1;
          return first.name.localeCompare(second.name, 'es', { sensitivity: 'base' });
        });

      const placeholder = new Option('Seleccionar país', '', true, true);
      placeholder.disabled = true;
      countrySelect.replaceChildren(placeholder);
      countries.forEach(({ countryCode, name, dialCode }) => {
        const option = new Option(`${name} (${dialCode})`, name);
        option.dataset.flag = countryCode.toLowerCase();
        option.dataset.dial = dialCode;
        countrySelect.add(option);
      });

      const countryMenu = document.createElement('div');
      countryMenu.className = 'country-menu';
      countryMenu.id = 'country-menu';
      countryMenu.hidden = true;

      const countrySearch = document.createElement('input');
      countrySearch.className = 'country-search';
      countrySearch.type = 'search';
      countrySearch.placeholder = 'Buscar país o prefijo';
      countrySearch.setAttribute('aria-label', 'Buscar país o prefijo');

      const countryList = document.createElement('div');
      countryList.className = 'country-list';
      countryList.setAttribute('role', 'listbox');
      countryList.setAttribute('aria-label', 'Países disponibles');
      countryMenu.append(countrySearch, countryList);
      countryCompact?.append(countryMenu);

      const closeCountryMenu = () => {
        countryMenu.hidden = true;
        countryFace?.setAttribute('aria-expanded', 'false');
      };
      const filterCountries = () => {
        const query = countrySearch.value.trim().toLocaleLowerCase('es');
        countryList.querySelectorAll<HTMLButtonElement>('.country-option').forEach((button) => {
          button.hidden = Boolean(query) && !(button.dataset.search ?? '').includes(query);
        });
      };
      const openCountryMenu = () => {
        countryMenu.hidden = false;
        countryFace?.setAttribute('aria-expanded', 'true');
        countrySearch.value = '';
        filterCountries();
        requestAnimationFrame(() => countrySearch.focus());
      };

      countries.forEach(({ countryCode, name, dialCode }) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'country-option';
        button.setAttribute('role', 'option');
        button.dataset.search = `${name.toLocaleLowerCase('es')} ${dialCode}`;

        const flag = document.createElement('span');
        flag.className = `fi fi-${countryCode.toLowerCase()}`;
        flag.setAttribute('aria-hidden', 'true');
        const label = document.createElement('span');
        label.className = 'country-option-name';
        label.textContent = name;
        const dial = document.createElement('span');
        dial.className = 'country-option-dial';
        dial.textContent = dialCode;
        button.append(flag, label, dial);
        button.addEventListener('click', () => {
          countrySelect.value = name;
          countrySelect.dispatchEvent(new Event('change', { bubbles: true }));
          closeCountryMenu();
        });
        countryList.append(button);
      });

      const updateCountryVisual = () => {
        const option = countrySelect.selectedOptions[0];
        const countryCode = option?.dataset.flag ?? '';
        countryCompact?.setAttribute('data-flag', countryCode);
        if (flagVisual) {
          flagVisual.className = countryCode
            ? `country-flag-visual fi fi-${countryCode}`
            : 'country-flag-visual';
          flagVisual.textContent = countryCode ? '' : '🌐';
        }
        countryFace?.setAttribute('aria-label', countrySelect.value ? `País: ${countrySelect.value}` : 'Seleccionar país');
        countrySelect.setAttribute('aria-label', countrySelect.value ? `País: ${countrySelect.value}` : 'Seleccionar país');
        countryList.querySelectorAll<HTMLButtonElement>('.country-option').forEach((button) => {
          button.setAttribute('aria-selected', String(button.querySelector('.country-option-name')?.textContent === countrySelect.value));
        });
      };

      const updateDialCode = () => {
        updateCountryVisual();
        const option = countrySelect.selectedOptions[0];
        const dialCode = option?.dataset.dial ?? '';
        if (!dialCode) return;

        const numberWithoutPreviousCode = phoneInput.value
          .trim()
          .replace(/^\+\d{1,4}\s*/, '')
          .trimStart();
        phoneInput.value = `${dialCode} ${numberWithoutPreviousCode}`;
        phoneInput.focus();
        phoneInput.setSelectionRange(phoneInput.value.length, phoneInput.value.length);
        phoneInput.dispatchEvent(new Event('input', { bubbles: true }));
      };

      const toggleCountryMenu = () => countryMenu.hidden ? openCountryMenu() : closeCountryMenu();
      const onCountryFaceKeydown = (event: KeyboardEvent) => {
        if (event.key === 'Enter' || event.key === ' ' || event.key === 'ArrowDown') {
          event.preventDefault();
          openCountryMenu();
        }
        if (event.key === 'Escape') closeCountryMenu();
      };
      const onDocumentPointerDown = (event: PointerEvent) => {
        if (!countryCompact?.contains(event.target as Node)) closeCountryMenu();
      };
      const resetCountryVisual = () => requestAnimationFrame(() => {
        updateCountryVisual();
        closeCountryMenu();
      });

      countryFace?.removeAttribute('aria-hidden');
      countryFace?.setAttribute('role', 'combobox');
      countryFace?.setAttribute('aria-haspopup', 'listbox');
      countryFace?.setAttribute('aria-controls', countryMenu.id);
      countryFace?.setAttribute('aria-expanded', 'false');
      if (countryFace) countryFace.tabIndex = 0;
      countrySelect.tabIndex = -1;
      updateCountryVisual();
      countryFace?.addEventListener('click', toggleCountryMenu);
      countryFace?.addEventListener('keydown', onCountryFaceKeydown);
      countrySearch.addEventListener('input', filterCountries);
      document.addEventListener('pointerdown', onDocumentPointerDown);
      countrySelect.addEventListener('change', updateDialCode);
      countrySelect.form?.addEventListener('reset', resetCountryVisual);
      cleanups.push(() => {
        countryFace?.removeEventListener('click', toggleCountryMenu);
        countryFace?.removeEventListener('keydown', onCountryFaceKeydown);
        countrySearch.removeEventListener('input', filterCountries);
        document.removeEventListener('pointerdown', onDocumentPointerDown);
        countrySelect.removeEventListener('change', updateDialCode);
        countrySelect.form?.removeEventListener('reset', resetCountryVisual);
        countryMenu.remove();
      });
    }

    const form = document.querySelector<HTMLFormElement>('#demo-form');
    const status = document.querySelector<HTMLElement>('#form-status');
    if (form && status) {
      const onSubmit = async (event: SubmitEvent) => {
        event.preventDefault();
        if (!form.reportValidity()) return;
        const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
        button?.setAttribute('disabled', 'true');
        status.textContent = 'Enviando tu solicitud…';
        try {
          const response = await fetch('/api/demo', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(Object.fromEntries(new FormData(form))),
          });
          if (!response.ok) throw new Error('Request failed');
          form.reset();
          status.textContent = '¡Solicitud recibida! El equipo de ARGOS te contactará pronto.';
        } catch {
          status.textContent = 'No pudimos enviar la solicitud. Escríbenos a informes@oisglobal.org.';
        } finally {
          button?.removeAttribute('disabled');
        }
      };
      form.addEventListener('submit', onSubmit);
      cleanups.push(() => form.removeEventListener('submit', onSubmit));
    }

    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return null;
}
