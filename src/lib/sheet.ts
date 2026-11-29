import Papa from 'papaparse';
import { readFile } from 'node:fs/promises';

async function load(url: string | undefined, fallback: string): Promise<Record<string, string>[]> {
  let text: string | undefined;
  if (url) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      text = await res.text();
    } catch (e) {
      console.warn(`[sheet] fetch failed (${e}); using local ${fallback}`);
    }
  }
  text ??= await readFile(new URL(`../../data/${fallback}`, import.meta.url), 'utf8');
  const { data } = Papa.parse<Record<string, string>>(text, {
    header: true,
    skipEmptyLines: true,
    transformHeader: (h) => h.trim().toLowerCase(),
  });
  return data.map((r) => Object.fromEntries(Object.entries(r).map(([k, v]) => [k, (v ?? '').trim()])));
}

export type Slot = { day: string; time: string; therapist: string; type: string; status: string };
export type News = { title: string; text: string; image_url: string; link: string };

export const getSchedule = async (): Promise<Slot[]> =>
  (await load(import.meta.env.SCHEDULE_CSV_URL ?? process.env.SCHEDULE_CSV_URL, 'schedule.csv')) as Slot[];

export async function getNews(): Promise<News[]> {
  const rows = await load(import.meta.env.NEWS_CSV_URL ?? process.env.NEWS_CSV_URL, 'news.csv');
  const today = new Date().toISOString().slice(0, 10);
  return rows
    .filter((r) => r.active.toUpperCase() === 'TRUE')
    .filter((r) => (!r.start_date || r.start_date <= today) && (!r.end_date || r.end_date >= today)) as unknown as News[];
}
