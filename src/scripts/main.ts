// Small, dependency-free progressive enhancements. The site works without any of this;
// each feature is opt-in via a data attribute.

/** Header: turn solid once the page is scrolled, and drive the mobile menu. */
function initHeader() {
    const header = document.querySelector<HTMLElement>('[data-header]');
    if (!header) return;

    const toggle = header.querySelector<HTMLButtonElement>('[data-menu-toggle]');
    const menu = header.querySelector<HTMLElement>('[data-menu]');
    const sync = () => header.toggleAttribute('data-solid', window.scrollY > 24 || (menu !== null && !menu.hidden));
    sync();
    window.addEventListener('scroll', sync, { passive: true });
    if (!toggle || !menu) return;

    const setOpen = (open: boolean) => {
        toggle.setAttribute('aria-expanded', String(open));
        menu.hidden = !open;
        sync();
    };

    toggle.hidden = false;
    toggle.addEventListener('click', () => setOpen(menu.hidden));
    menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !menu.hidden) {
            setOpen(false);
            toggle.focus();
        }
    });
    window.matchMedia('(min-width: 640px)').addEventListener('change', (e) => e.matches && setOpen(false));
}

/**
 * [data-gauge]: the depth gauge on the home page. Each link points at a section and carries its depth in feet.
 * The marker slides between the links as the matching sections scroll by.
 */
function initGauge() {
    const gauge = document.querySelector<HTMLElement>('[data-gauge]');
    if (!gauge) return;

    const readout = gauge.querySelector<HTMLElement>('[data-gauge-readout]')!;
    const stops = Array.from(gauge.querySelectorAll<HTMLAnchorElement>('a[data-depth]')).flatMap((link) => {
        const section = document.getElementById(link.hash.slice(1));
        return section ? [{ link, section, depth: Number(link.dataset.depth) }] : [];
    });
    if (stops.length < 2) return;

    let tops: number[] = [];
    let queued = false;

    const measure = () => {
        const end = document.documentElement.scrollHeight - window.innerHeight;
        tops = stops.map(({ section }) => Math.min(section.getBoundingClientRect().top + window.scrollY - 96, end));
        tops[0] = 0;
    };

    const draw = () => {
        queued = false;
        const y = window.scrollY;
        let i = tops.findLastIndex((top) => y >= top - 1);
        i = Math.max(0, i);
        const next = Math.min(i + 1, stops.length - 1);
        const span = tops[next] - tops[i];
        const t = span > 0 ? Math.min(1, (y - tops[i]) / span) : 0;
        const depth = stops[i].depth + (stops[next].depth - stops[i].depth) * t;

        gauge.style.setProperty('--at', String((i + t) / (stops.length - 1)));
        readout.textContent = `${Math.round(depth)} ft`;
        const active = Math.round(i + t);
        stops.forEach(({ link }, n) => (n === active ? link.setAttribute('aria-current', 'location') : link.removeAttribute('aria-current')));
    };

    const queue = () => {
        if (queued) return;
        queued = true;
        requestAnimationFrame(draw);
    };

    new ResizeObserver(() => {
        measure();
        queue();
    }).observe(document.body);
    window.addEventListener('scroll', queue, { passive: true });
}

/** [data-copy="text"]: copy to the clipboard. Buttons start hidden and are only shown when the Clipboard API exists. */
function initCopy() {
    if (!navigator.clipboard) return;

    document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((button) => {
        const status = button.querySelector<HTMLElement>('[data-copy-status]');
        const idleText = status?.textContent ?? '';
        button.hidden = false;
        button.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(button.dataset.copy ?? '');
            } catch {
                return;
            }
            button.setAttribute('data-copied', '');
            if (status) status.textContent = 'Copied';
            window.setTimeout(() => {
                button.removeAttribute('data-copied');
                if (status) status.textContent = idleText;
            }, 2000);
        });
    });
}

/** [data-print]: open the print dialog (buttons start hidden, since printing needs JS). */
function initPrint() {
    document.querySelectorAll<HTMLButtonElement>('[data-print]').forEach((button) => {
        button.hidden = false;
        button.addEventListener('click', () => window.print());
    });
}

initHeader();
initGauge();
initCopy();
initPrint();
