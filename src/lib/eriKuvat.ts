/** Saman talon asunnoilla on Lomarenkaan syötteessä usein sama kuva. Vierekkäin ne näyttävät virheeltä, joten ensin tulee jokaisesta kuvasta yksi mökki ja loput listan lopussa. */
const jaa = <T,>(mokit: T[], kuva: (m: T) => string | null | undefined): [T[], T[]] => {
  const nahty = new Set<string>()
  const eri: T[] = []
  const loput: T[] = []
  for (const m of mokit) {
    const osoite = kuva(m)?.split('?')[0]
    if (osoite && nahty.has(osoite)) { loput.push(m); continue }
    if (osoite) nahty.add(osoite)
    eri.push(m)
  }
  return [eri, loput]
}
export const eriKuvatEnsin = <T,>(mokit: T[], kuva: (m: T) => string | null | undefined): T[] => jaa(mokit, kuva).flat()
/** Montako mökkiä listan alussa on omalla kuvallaan. */
export const eriKuvia = <T,>(mokit: T[], kuva: (m: T) => string | null | undefined): number => jaa(mokit, kuva)[0].length
