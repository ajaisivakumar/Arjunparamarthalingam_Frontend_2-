import type { PublicationData } from '../data/types';

export function formatBibtex(pub: PublicationData): string {
  const year = pub.year || 'n.d.';
  const cleanKey = (pub.title || 'record')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .slice(0, 24);
  const type = pub.category === 'journal' ? '@article' : '@inproceedings';
  const venueField = pub.category === 'journal' ? 'journal' : 'booktitle';
  const lines = [
    `${type}{arjun_${year}_${cleanKey},`,
    `  author  = {${pub.authors || 'P. Arjun'}},`,
    `  title   = {${pub.title}},`,
    `  ${venueField} = {${pub.venue}},`,
    `  year    = {${year}},`,
  ];
  if (pub.pages) lines.push(`  pages   = {${pub.pages}},`);
  if (pub.doi) lines.push(`  doi     = {${pub.doi.replace(/^https?:\/\/(dx\.)?doi\.org\//i, '')}},`);
  lines.push('}');
  return lines.join('\n');
}

export function formatApaCitation(pub: PublicationData): string {
  const year = pub.year ? `(${pub.year})` : `(${pub.date || 'n.d.'})`;
  const doiOrUrl = pub.doi || pub.url || '';
  return `${pub.authors} ${year}. ${pub.title}. ${pub.venue}${pub.pages ? `, pp. ${pub.pages}` : ''}.${doiOrUrl ? ` ${doiOrUrl}` : ''}`;
}
