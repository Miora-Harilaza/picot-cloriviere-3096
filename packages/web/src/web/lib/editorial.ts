import records from '../content/catalog.json';
import topics from '../content/categories.json';

export type RecordEntry = (typeof records)[number];
export const articles = records.filter((row) => row.date);
export const byPath = new Map(records.map((row) => [row.path, row]));
export const categories: Record<string, string> = topics;
export const aliases: Record<string, string> = {
  '/les-actus/': '/actualites/',
  '/rejoignez-nous/': '/agir-avec-nous/',
  '/qui-sommes-nous/membres/grandir-a-antsirabe/': '/grandir-a-antsirabe/',
  '/qui-sommes-nous/membres/centre-mirana-tsiky/': '/centre-mirana-tsiky/',
  '/qui-sommes-nous/membres/ach-terreaux-de-lespoir/': '/ach-terreaux-de-lespoir/',
  '/qui-sommes-nous/membres/enfants-don-bosco/': '/enfants-don-bosco/',
};
export const formatDate = (iso: string) => new Intl.DateTimeFormat('fr-FR', {dateStyle:'long', timeZone:'UTC'}).format(new Date(iso));
export const normalize = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLocaleLowerCase('fr').replace(/[’']/g,' ');
export const documents = import.meta.glob<{default: {html: string; coverOriginal: string}}>('../content/documents/*.json');
