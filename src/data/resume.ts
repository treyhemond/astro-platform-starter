// ─────────────────────────────────────────────────────────────────────────────
// Résumé data — the single source of truth for career facts. The home page
// (education), the /resume page and the structured
// data for search engines all read from here. Keep it in line with the General PDF résumé. Update a job once, here.
// Dates use 'YYYY-MM'; `end: null` means "Present".
// ─────────────────────────────────────────────────────────────────────────────
export interface Role {
    role: string;
    org: string;
    start: string;
    end: string | null;
    note?: string;
    bullets: string[];
}

export interface SkillArea {
    area: string;
    items: string[];
}

export const resume = {
    headline: ['Sales', 'Client Service', 'Communications'],
    location: { city: 'Palm Harbor', region: 'FL' },

    summary:
        'Client-focused sales and service professional with an M.S. in Business Management from the University of Florida. Ranked #1 sales representative every month at an authorized AT&T retailer and has provided polished, client-facing service at catered events since 2016. Also led a PR strategy that earned coverage in the Wall Street Journal and the Associated Press, and brings campaign outreach experience (5,000+ voter calls, $10,000+ raised).',

    skills: [
        {
            area: 'Sales & Client Relations',
            items: ['Consultative selling', 'Upselling & cross-selling', 'Objection handling', 'Customer retention']
        },
        {
            area: 'Communications & PR',
            items: ['Media relations', 'Press releases', 'Crisis communications', 'Messaging', 'Public speaking']
        },
        {
            area: 'Campaigns & Organizing',
            items: ['Voter outreach', 'Phone banking', 'Fundraising events', 'Volunteer recruitment & training']
        },
        {
            area: 'Operations',
            items: ['Event planning', 'Budgeting', 'Scheduling & coordination', 'Stakeholder management']
        },
        {
            area: 'Tools',
            items: ['Microsoft Office', 'CRM and point-of-sale systems', 'Canva', 'Social media platforms']
        }
    ] satisfies SkillArea[],

    experience: [
        {
            role: 'Sales Representative',
            org: 'Alliance Mobile (Authorized AT&T Retailer)',
            start: '2023-08',
            end: '2024-02',
            bullets: [
                'Ranked #1 sales representative among peers every month, consistently exceeding individual and store sales targets.',
                'Identified customer needs and matched them with tailored product and service plans, driving upsell and cross-sell revenue.',
                'Built customer loyalty through empathetic, solutions-focused service in a fast-paced retail environment.'
            ]
        },
        {
            role: 'Event Server',
            org: 'Delectables Fine Catering, Inc.',
            note: 'On-Call',
            start: '2016-11',
            end: null,
            bullets: ['Provide polished, client-facing service at large weddings and private and corporate events; on-call team member since 2016.']
        },
        {
            role: 'Field Organizer',
            org: 'Florida Democratic Party',
            start: '2020-06',
            end: '2020-11',
            bullets: [
                'Planned and executed 2 statewide virtual fundraisers featuring Florida state senators and representatives, raising $10,000+.',
                'Recruited, trained, and led a team of 10 volunteers; personally made 5,000+ voter contact calls.'
            ]
        }
    ] satisfies Role[],

    leadership: [
        {
            role: 'Public Relations Director',
            org: 'University of Florida College Democrats',
            start: '2019-01',
            end: '2021-05',
            bullets: [
                'Directed PR for the largest political organization on campus (100+ members) during a presidential election year, securing earned media in the Wall Street Journal, the Associated Press, and ABC News (Australia).',
                'Wrote press releases, coordinated interviews, and managed crisis communications; drove an approximately 20% increase in event attendance and membership.'
            ]
        },
        {
            role: 'Co-Founder & President',
            org: 'St. Petersburg College Young Democrats',
            start: '2018-08',
            end: '2018-12',
            bullets: [
                'Founded the organization and registered 200+ new voters in partnership with local campaigns.',
                'Also served as Student Government President, securing funding for 20+ student organizations and leading homecoming festivities for 500+ students.'
            ]
        }
    ] satisfies Role[],

    education: [
        { school: 'University of Florida', degree: 'M.S. in Business Management', date: '2022-08' },
        { school: 'University of Florida', degree: 'B.A. in Political Science; Minor in Mass Communication Studies', date: '2021-05' },
        { school: 'St. Petersburg College', degree: 'Associate of Arts', date: '2018-12' }
    ],

    /** The "Additional" section on /resume, worded as on the PDF résumé. */
    additional: [
        'UF Club Table Tennis Treasurer: managed a $4,000+ annual budget; ran a fundraising tournament generating $800+.',
        'Completed an 11-month, 20-state solo road trip across 15 national parks (2022–2023).'
    ],

};

const monthFormatter = new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });

/** '2023-08' → 'Aug 2023'; null → 'Present'. */
export function formatMonth(value: string | null) {
    if (!value) return 'Present';
    const [year, month] = value.split('-').map(Number);
    return monthFormatter.format(new Date(Date.UTC(year, month - 1)));
}

export function formatRange(start: string, end: string | null) {
    return `${formatMonth(start)} – ${formatMonth(end)}`;
}
