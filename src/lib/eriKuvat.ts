/** Saman talon asunnoilla on Lomarenkaan syötteessä usein sama kuva. Vierekkäin ne näyttävät virheeltä, joten ensin tulee jokaisesta kuvasta yksi mökki ja loput listan lopussa. */
export const eriKuvatEnsin = <T extends { img: string | null }>(mokit: T[]): T[] => {
  const nahty = new Set<string>()
  const loput: T[] = []
  const eri = mokit.filter((m) => {
    const kuva = m.img?.split('?')[0]
    if (!kuva) return true
    if (nahty.has(kuva)) { loput.push(m); return false }
    nahty.add(kuva)
    return true
  })
  return [...eri, ...loput]
}
