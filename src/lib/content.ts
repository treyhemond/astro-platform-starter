// Query helpers for content collections, so pages share the same sorting and draft rules.
import { getCollection, type CollectionEntry } from 'astro:content';

export type Work = CollectionEntry<'work'>;
export type AfterHoursEntry = CollectionEntry<'afterHours'>;

const isPublished = ({ data }: { data: { draft?: boolean } }) => import.meta.env.DEV || !data.draft;

export async function getWork() {
    const work = await getCollection('work', isPublished);
    return work.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getAfterHours() {
    const entries = await getCollection('afterHours', isPublished);
    return entries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
