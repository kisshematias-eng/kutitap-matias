/* ==========================================================================
   Kutitap Collective – plain JavaScript (no frameworks or libraries)

   The site works without JavaScript; these scripts add:
     1. Header: transparent-on-hero state and mobile menu
     2. Scroll reveal animations
     3. Programmes explorer (accessible tabs)
     4. Services page: highlight the section being read
     5. Updates page: filter by category without reloading
     6. Contact form: live validation, error summary, character counter
     7. Newsletter form: email check
     8. "Sending…" state on form buttons
   ========================================================================== */
(function () {
    'use strict';

    /* ---------- 1. Header & mobile menu ---------- */
    function initHeader() {
        var header = document.querySelector('[data-site-header]');
        var toggle = document.querySelector('[data-menu-toggle]');
        var menu = document.querySelector('[data-mobile-menu]');
        if (!header) return;

        function onScroll() {
            header.classList.toggle('is-scrolled', window.scrollY > 24);
        }
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });

        if (!toggle || !menu) return;
        var label = toggle.querySelector('[data-menu-label]');
        var isOpen = false;

        function setOpen(open) {
            isOpen = open;
            menu.classList.toggle('is-open', open);
            header.classList.toggle('is-menu-open', open);
            toggle.setAttribute('aria-expanded', String(open));
            if (label) label.textContent = open ? 'Close menu' : 'Open menu';
            // inert removes the closed menu from keyboard and screen-reader navigation
            if (open) menu.removeAttribute('inert');
            else menu.setAttribute('inert', '');
            // Stop the page behind from scrolling while the menu is open
            document.body.style.overflow = open ? 'hidden' : '';
        }

        toggle.addEventListener('click', function () {
            setOpen(!isOpen);
        });

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && isOpen) {
                setOpen(false);
                toggle.focus();
            }
        });

        // Close after choosing a link (matters for same-page links like #newsletter)
        menu.addEventListener('click', function (event) {
            if (event.target.closest('a')) setOpen(false);
        });

        // Close if the window grows to desktop size
        window.matchMedia('(min-width: 1024px)').addEventListener('change', function (mq) {
            if (mq.matches && isOpen) setOpen(false);
        });
    }

    /* ---------- 2. Scroll reveal ---------- */
    function initReveal() {
        var items = document.querySelectorAll('.reveal');
        if (!items.length) return;

        if (!('IntersectionObserver' in window)) {
            items.forEach(function (el) { el.classList.add('is-visible'); });
            return;
        }

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target); // once visible, stays visible
                }
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

        items.forEach(function (el) { observer.observe(el); });
    }

    /* ---------- 3. Programmes explorer (WAI-ARIA tabs pattern) ---------- */
    function initTabs() {
        document.querySelectorAll('[data-tabs]').forEach(function (root) {
            var tabs = Array.prototype.slice.call(root.querySelectorAll('[data-tab]'));
            var panels = Array.prototype.slice.call(root.querySelectorAll('[data-panel]'));
            var active = 0;

            function select(index, moveFocus) {
                active = (index + tabs.length) % tabs.length;
                tabs.forEach(function (tab, i) {
                    var selected = i === active;
                    tab.setAttribute('aria-selected', String(selected));
                    tab.tabIndex = selected ? 0 : -1;
                    panels[i].hidden = !selected;
                });
                if (moveFocus) tabs[active].focus();
            }

            tabs.forEach(function (tab, i) {
                tab.addEventListener('click', function () { select(i, false); });
                tab.addEventListener('mouseenter', function () { select(i, false); });
            });

            root.querySelector('[role="tablist"]').addEventListener('keydown', function (event) {
                var keys = {
                    ArrowDown: active + 1,
                    ArrowRight: active + 1,
                    ArrowUp: active - 1,
                    ArrowLeft: active - 1,
                    Home: 0,
                    End: tabs.length - 1
                };
                if (event.key in keys) {
                    event.preventDefault();
                    select(keys[event.key], true);
                }
            });
        });
    }

    /* ---------- 4. Services page: active section in the side navigation ---------- */
    function initSectionNav() {
        var nav = document.querySelector('[data-section-nav]');
        if (!nav || !('IntersectionObserver' in window)) return;

        var links = nav.querySelectorAll('a[href^="#"]');
        function setActive(id) {
            links.forEach(function (link) {
                if (link.getAttribute('href') === '#' + id) link.setAttribute('aria-current', 'true');
                else link.removeAttribute('aria-current');
            });
        }

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) setActive(entry.target.id);
            });
        }, { rootMargin: '-40% 0px -55% 0px' });

        document.querySelectorAll('[data-section]').forEach(function (section) {
            observer.observe(section);
        });
    }

    /* ---------- 5. Updates page: category filter ---------- */
    function initFilters() {
        var group = document.querySelector('[data-filters]');
        var list = document.querySelector('[data-filter-list]');
        if (!group || !list) return;

        var buttons = group.querySelectorAll('[data-filter]');
        var items = list.querySelectorAll('[data-category]');
        var empty = list.querySelector('[data-filter-empty]');

        group.addEventListener('click', function (event) {
            var button = event.target.closest('[data-filter]');
            if (!button) return;
            event.preventDefault();

            var category = button.getAttribute('data-filter');
            var shown = 0;

            buttons.forEach(function (b) {
                if (b === button) b.setAttribute('aria-current', 'true');
                else b.removeAttribute('aria-current');
            });
            items.forEach(function (item) {
                var match = category === 'All' || item.getAttribute('data-category') === category;
                item.hidden = !match;
                if (match) shown++;
            });
            if (empty) empty.hidden = shown > 0;

            // Keep the address bar in step, so the filtered view can be shared or refreshed
            var url = new URL(window.location.href);
            if (category === 'All') url.searchParams.delete('category');
            else url.searchParams.set('category', category);
            url.hash = '';
            history.replaceState(null, '', url);
        });
    }

    /* ---------- Shared validation (same rules and messages as includes/forms.php) ---------- */
    var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function emailError(value) {
        var email = value.trim();
        if (!email) return 'Please enter your email address.';
        if (!EMAIL_RE.test(email)) return 'Please enter a valid email address, like name@example.com.';
        return '';
    }

    function validateContact(values) {
        var errors = {};
        var name = values.name.trim();
        var message = values.message.trim();

        if (!name) errors.name = 'Please tell us your name.';
        else if (name.length < 2) errors.name = 'Your name looks a little short.';

        var email = emailError(values.email);
        if (email) errors.email = email;

        if (!values.topic) errors.topic = 'Please choose what your message is about.';

        if (!message) errors.message = 'Please write a message.';
        else if (message.length < 20) errors.message = 'Please give us a little more detail (at least 20 characters).';
        else if (values.message.length > 3000) errors.message = 'Please keep your message under 3,000 characters.';

        if (!values.consent) errors.consent = 'Please confirm we can use your details to reply.';
        return errors;
    }

    /** Show or clear the error message under one field. */
    function showFieldError(input, message) {
        var box = document.querySelector('[data-error-for="' + input.id + '"]');
        input.setAttribute('aria-invalid', message ? 'true' : 'false');
        if (!box) return;
        box.querySelector('span').textContent = message;
        box.hidden = !message;
    }

    /** "Sending…" state: disable the button and swap the icon for a spinner. */
    function setBusy(form) {
        var button = form.querySelector('[data-submit]');
        if (!button) return;
        var text = button.querySelector('[data-submit-label]');
        var idle = button.querySelector('[data-icon-idle]');
        var busy = button.querySelector('[data-icon-busy]');
        // Disable on the next tick so the browser still submits the form normally
        setTimeout(function () { button.disabled = true; }, 0);
        if (text) {
            text.dataset.idleText = text.textContent;
            text.textContent = text.getAttribute('data-busy-text');
        }
        if (idle) idle.hidden = true;
        if (busy) busy.hidden = false;
    }

    /* ---------- 6. Contact form ---------- */
    function initContactForm() {
        var form = document.querySelector('[data-contact-form]');
        if (!form) return;

        var order = ['name', 'email', 'topic', 'message', 'consent'];
        var ORG_TOPICS = ['partnership', 'brand', 'media'];
        var fields = {};
        order.forEach(function (name) { fields[name] = form.elements[name]; });

        var summary = form.querySelector('[data-error-summary]');
        var summaryTitle = form.querySelector('[data-error-summary-title]');
        var summaryList = form.querySelector('[data-error-summary-list]');
        var counter = form.querySelector('[data-message-count]');
        var orgField = form.querySelector('[data-org-field]');

        // Fields the visitor has already left (errors only show for these).
        // After a server-side check, every field counts as touched.
        var touched = {};
        if (summary && !summary.hidden) {
            order.forEach(function (name) { touched[name] = true; });
            summary.focus();
        }

        function values() {
            return {
                name: fields.name.value,
                email: fields.email.value,
                topic: fields.topic.value,
                message: fields.message.value,
                consent: fields.consent.checked
            };
        }

        function render() {
            var errors = validateContact(values());
            var list = [];

            order.forEach(function (name) {
                var message = touched[name] ? (errors[name] || '') : '';
                showFieldError(fields[name], message);
                if (message) list.push({ name: name, message: message });
            });

            // Error summary with links to each field
            summaryList.innerHTML = '';
            list.forEach(function (item) {
                var li = document.createElement('li');
                var a = document.createElement('a');
                a.href = '#' + fields[item.name].id;
                a.textContent = item.message;
                a.setAttribute('data-field', item.name);
                li.appendChild(a);
                summaryList.appendChild(li);
            });
            summaryTitle.textContent = 'Please check ' + (list.length === 1 ? 'this field' : 'these ' + list.length + ' fields') + ':';
            summary.hidden = list.length === 0;

            return list.length;
        }

        function updateCounter() {
            if (counter) counter.textContent = fields.message.value.trim().length + ' / 3,000 characters (minimum 20)';
        }

        function updateOrgField() {
            if (orgField) orgField.classList.toggle('is-collapsed', ORG_TOPICS.indexOf(fields.topic.value) === -1);
        }

        order.forEach(function (name) {
            var input = fields[name];
            input.addEventListener('blur', function () {
                touched[name] = true;
                render();
            });
            input.addEventListener(input.type === 'checkbox' || input.tagName === 'SELECT' ? 'change' : 'input', function () {
                if (touched[name]) render();
            });
        });

        fields.message.addEventListener('input', updateCounter);
        fields.topic.addEventListener('change', updateOrgField);
        updateOrgField();

        // Summary links move focus straight into the field
        summary.addEventListener('click', function (event) {
            var link = event.target.closest('a');
            if (!link) return;
            event.preventDefault();
            var id = link.getAttribute('href').slice(1);
            var input = document.getElementById(id);
            if (input) input.focus();
        });

        form.addEventListener('submit', function (event) {
            order.forEach(function (name) { touched[name] = true; });
            if (render() > 0) {
                event.preventDefault();
                summary.focus();
                return;
            }
            setBusy(form);
        });
    }

    /* ---------- 7. Newsletter form ---------- */
    function initNewsletterForm() {
        var form = document.querySelector('[data-newsletter-form]');
        if (!form) return;
        var email = form.elements.email;

        form.addEventListener('submit', function (event) {
            var message = emailError(email.value);
            showFieldError(email, message);
            if (message) {
                event.preventDefault();
                email.focus();
                return;
            }
            setBusy(form);
        });

        // Clear the error as soon as the address becomes valid
        email.addEventListener('input', function () {
            if (email.getAttribute('aria-invalid') === 'true' && !emailError(email.value)) {
                showFieldError(email, '');
            }
        });
    }

    /* ---------- Start ---------- */
    initHeader();
    initReveal();
    initTabs();
    initSectionNav();
    initFilters();
    initContactForm();
    initNewsletterForm();

    // Pages restored from the back/forward cache: re-enable any "Sending…" buttons
    window.addEventListener('pageshow', function (event) {
        if (!event.persisted) return;
        document.querySelectorAll('[data-submit]').forEach(function (button) {
            button.disabled = false;
            var text = button.querySelector('[data-submit-label]');
            var idle = button.querySelector('[data-icon-idle]');
            var busy = button.querySelector('[data-icon-busy]');
            if (text && text.dataset.idleText) text.textContent = text.dataset.idleText;
            if (idle) idle.hidden = false;
            if (busy) busy.hidden = true;
        });
    });
})();
