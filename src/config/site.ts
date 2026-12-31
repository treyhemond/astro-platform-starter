// ─────────────────────────────────────────────────────────────────────────────
// Site configuration: identity, navigation, links and shared page copy.
// Career facts (jobs, skills, education) live in src/data/resume.ts.
// The home page's section copy lives in src/pages/index.astro.
// ─────────────────────────────────────────────────────────────────────────────
import type { IconName } from '../lib/icons';

export interface NavItem {
    label: string;
    href: string;
}

export interface SocialLink {
    label: string;
    href: string;
    icon: IconName;
}

const email = 'treyhemond@gmail.com';
const linkedin = 'https://www.linkedin.com/in/treyhemond';

export const site = {
    /** Full name, used in the header, footer, page titles and meta tags. */
    name: 'Trey Hemond',
    /** Appended to the name in the home page <title>. */
    tagline: 'Sales and communications',
    /** Default meta description for search engines and link previews. */
    description:
        'Trey Hemond works in sales and communications in Palm Harbor, Florida: #1 in sales every month, and a PR director who handled interviews with the Wall Street Journal and the Associated Press.',
    /** Default social preview image (1200×630) in /public. */
    ogImage: '/og-image.png',

    email,
    linkedin,

    /** Primary navigation. */
    nav: [
        { label: 'Work', href: '/work' },
        { label: 'Résumé', href: '/resume' },
        { label: 'Contact', href: '/#contact' }
    ] satisfies NavItem[],

    /** Profiles shown in the footer. */
    socials: [
        { label: 'LinkedIn', href: linkedin, icon: 'linkedin' },
        { label: 'Email', href: `mailto:${email}`, icon: 'mail' }
    ] satisfies SocialLink[],

    /** Fun projects (src/pages/after-hours/), linked from the sea floor of the home page and the footer. */
    afterHours: {
        title: 'After Hours',
        href: '/after-hours',
        intro: 'The bottom of the dive. Games, side projects and things I want to share with friends live down here.'
    },

    /** Repository for this site, linked from the footer. Set to '' to hide. */
    sourceUrl: 'https://github.com/treyhemond/astro-platform-starter'
};

export type SiteConfig = typeof site;
