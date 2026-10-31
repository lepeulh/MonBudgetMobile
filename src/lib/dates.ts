// Utilitaires de dates — toutes les dates de l'application sont des textes
// au format ISO « AAAA-MM-JJ » (celui que Supabase attend pour une colonne date).

const deuxChiffres = (n: number) => String(n).padStart(2, '0');

/** Date JavaScript -> « AAAA-MM-JJ » dans le fuseau horaire LOCAL.
 *  (toISOString() convertit en UTC et peut donner la veille après minuit.) */
export function dateVersIso(date: Date): string {
  return `${date.getFullYear()}-${deuxChiffres(date.getMonth() + 1)}-${deuxChiffres(date.getDate())}`;
}

/** « AAAA-MM-JJ » -> Date locale (à minuit). */
export function isoVersDate(iso: string): Date {
  const [annee, mois, jour] = iso.split('-').map(Number);
  return new Date(annee, (mois || 1) - 1, jour || 1);
}

/** Date du jour au format « AAAA-MM-JJ ». */
export function aujourdhuiIso(): string {
  return dateVersIso(new Date());
}

/** « 2026-10-25 » -> « 25/10/2026 ». */
export function formaterDateFR(iso: string): string {
  if (!iso) return '';
  const [annee, mois, jour] = iso.split('-');
  return `${jour}/${mois}/${annee}`;
}
