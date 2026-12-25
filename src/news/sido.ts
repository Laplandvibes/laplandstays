/**
 * Yhdysviivalla alkava sananosa ei irtoa rivin loppuun (Vesa 6.11.2026, Raskasta Joulua -juttu:
 * "heavy metal -" jäi rivin loppuun ja "sovituksina" seuraavalle). Suomen "heavy metal -sovituksina",
 * "Countdown to Christmas -tapahtumalla" ja "Jouluyö, juhlayö -laulun" ovat yksi kokonaisuus:
 * väli ennen viivaa on sitova (U+00A0) ja viivan jälkeen sanaliitos (U+2060), jolloin rivi katkeaa
 * vasta ennen edellistä sanaa. Sama periaate kuin hubin `fix-dash-nbsp` (11-artikkelin-viimeistely §4f).
 * Vain näkyvään tekstiin: kielitiedostot pysyvät puhtaina, ja ryömittävä runko käyttää niitä sellaisenaan.
 */
export function sido(s: string): string {
  return sidoKello(sidoPaiva(s.replace(/\s-(?=\p{L})/gu, '\u00a0-\u2060')));
}

/** Kellonaika pysyy koossa: "klo 18.00", "kl. 18.00", "18.00 Uhr" ja väli "18.00–22.00" eivät katkea riviltä toiselle. */
function sidoKello(s: string): string {
  return s
    .replace(/(?<=(?:^|\s)(?:klo|kello|kl\.)) (?=\d)/giu, '\u00a0')
    .replace(/(?<=\d) (?=(?:Uhr|uur)(?!\p{L}))/gu, '\u00a0')
    .replace(/(?<=\d)([~～])(?=\d)/gu, '\u2060$1\u2060');
}

/** Päivä ja kuukausi pysyvät samalla rivillä: "23. joulukuuta", "23. Dezember", "23 December", "23 décembre".
 *  Myös päiväväli "4.–8. marraskuuta" pysyy koossa eikä jää viivan kohdalta kahdelle riville,
 *  ja hinta "750 £" tai "£ 599" pysyy yhdellä rivillä. Yksi iso kirjain ei irtoa nimestään ("X Games"). */
export function sidoPaiva(s: string): string {
  return s
    .replace(/(?<=\d\.?)–(?=\d)/gu, '–\u2060')
    .replace(/(?<=\d) (?=[£€%])|(?<=[£€]) (?=\d)/gu, '\u00a0')
    .replace(/(?<=\d) (?=(?:km|m²|m|ha|min|h)(?![\p{L}\d]))/gu, '\u00a0')
    .replace(/(?<=\s)(\p{Lu}) (?=\p{Lu}\p{Ll})/gu, '$1\u00a0')
    .replace(/(?<![\d.])(\d{1,2}\.) (?=\p{L})/gu, '$1\u00a0')
    .replace(/(?<![\d.])(\d{1,2}(?:er|º)?) (?=(?:de )?(?:jan|feb|fév|fev|mar|mär|maa|apr|avr|abr|may|mai|maj|mag|jun|jui|giu|jul|lug|aug|aoû|ago|sep|set|okt|oct|out|ott|nov|dec|déc|dic|dez)\p{L}*)/giu, '$1\u00a0');
}
