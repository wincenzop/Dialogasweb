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

export type Slot = { group: string; stage: string; num: string; start_date: string; end_date: string; time: string; seminar: string; leaders: string; note: string };
export type News = { kicker: string; title: string; subtitle: string; text: string; image_url: string; link: string; link_label: string; link2: string; link2_label: string };

export async function getSchedule(): Promise<Slot[]> {
  return (await load(import.meta.env.SCHEDULE_CSV_URL ?? process.env.SCHEDULE_CSV_URL, 'schedule.csv')) as unknown as Slot[];
}

export async function getNews(): Promise<News[]> {
  const rows = await load(import.meta.env.NEWS_CSV_URL ?? process.env.NEWS_CSV_URL, 'news.csv');
  const today = new Date().toISOString().slice(0, 10);
  return rows
    .filter((r) => (r.active ?? '').toUpperCase() === 'TRUE')
    .filter((r) => (!r.start_date || r.start_date <= today) && (!r.end_date || r.end_date >= today)) as unknown as News[];
}

const MONTHS = ['Sausio', 'Vasario', 'Kovo', 'Balandžio', 'Gegužės', 'Birželio', 'Liepos', 'Rugpjūčio', 'Rugsėjo', 'Spalio', 'Lapkričio', 'Gruodžio'];

/** "Sausio 28–29 d." / "Rugsėjo 2 d., 17:30–20:45" */
export function fmtRange(start: string, end: string, time = ''): string {
  const [, sm, sd] = start.split('-').map(Number);
  let out: string;
  if (!end || end === start) out = `${MONTHS[sm - 1]} ${sd} d.`;
  else {
    const [, em, ed] = end.split('-').map(Number);
    out = em === sm ? `${MONTHS[sm - 1]} ${sd}–${ed} d.` : `${MONTHS[sm - 1]} ${sd} – ${MONTHS[em - 1]} ${ed} d.`;
  }
  return time ? `${out}, ${time}` : out;
}
