'use client';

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
      const updateCountryVisual = () => {
        const option = countrySelect.selectedOptions[0];
        countryCompact?.setAttribute('data-flag', option?.dataset.flag ?? '');
        countrySelect.setAttribute('aria-label', countrySelect.value ? `País: ${countrySelect.value}` : 'Seleccionar país');
      };

      const updateDialCode = () => {
        updateCountryVisual();
        const option = countrySelect.selectedOptions[0];
        const dialCode = option?.dataset.dial ?? '';
        if (!dialCode) return;

        const numberWithoutPreviousCode = phoneInput.value
          .trim()
          .replace(/^\+(?:51|52|56|57)\s*/, '')
          .trimStart();
        phoneInput.value = `${dialCode} ${numberWithoutPreviousCode}`;
        phoneInput.focus();
        phoneInput.setSelectionRange(phoneInput.value.length, phoneInput.value.length);
        phoneInput.dispatchEvent(new Event('input', { bubbles: true }));
      };

      const resetCountryVisual = () => requestAnimationFrame(updateCountryVisual);
      updateCountryVisual();
      countrySelect.addEventListener('change', updateDialCode);
      countrySelect.form?.addEventListener('reset', resetCountryVisual);
      cleanups.push(() => {
        countrySelect.removeEventListener('change', updateDialCode);
        countrySelect.form?.removeEventListener('reset', resetCountryVisual);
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
