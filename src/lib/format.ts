const dateFormatter = new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });

/** Formats a date like "Oct 16, 2026". Uses UTC so frontmatter dates don't shift by a day. */
export function formatDate(date: Date) {
    return dateFormatter.format(date);
}

/** True when a link points off-site, so it can open in a new tab. */
export function isExternal(href: string) {
    return /^https?:\/\//.test(href);
}
