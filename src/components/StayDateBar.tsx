import { useLang, type Lang } from '../i18n/useLang'
import type { StayDates } from '../lib/affiliate'
import { addDays, isoDay, kelvolliset, uusiTulo } from '../lib/matkapaivat'
import { Kentta } from './osat/osat'

/**
 * Kevyt päivävalitsin hotellikorttien yhteyteen (21.12.2026).
 * Lukija valitsee saapumisen, lähdön ja aikuisten määrän ennen kuin siirtyy
 * kumppanin varauskalenteriin. Valitut päivät välitetään propertyLodgingLinkin
 * query-parametreina (checkin, checkout, adults), eikä kohde avaudu valmiiksi
 * väärillä päivillä.
 */

const COPY: Record<Lang, { aria: string; checkin: string; checkout: string; adults: string; guest: string; guests: string }> = {
  en: { aria: 'Choose your dates', checkin: 'Check in', checkout: 'Check out', adults: 'Guests', guest: 'guest', guests: 'guests' },
  fi: { aria: 'Valitse päivät', checkin: 'Saapuminen', checkout: 'Lähtö', adults: 'Aikuiset', guest: 'aikuinen', guests: 'aikuista' },
  de: { aria: 'Reisedaten wählen', checkin: 'Anreise', checkout: 'Abreise', adults: 'Gäste', guest: 'Gast', guests: 'Gäste' },
  ja: { aria: '日程を選択', checkin: 'チェックイン', checkout: 'チェックアウト', adults: '人数', guest: '名', guests: '名' },
  es: { aria: 'Elija sus fechas', checkin: 'Entrada', checkout: 'Salida', adults: 'Huéspedes', guest: 'huésped', guests: 'huéspedes' },
  'pt-BR': { aria: 'Escolha as datas', checkin: 'Check-in', checkout: 'Check-out', adults: 'Hóspedes', guest: 'hóspede', guests: 'hóspedes' },
  'zh-CN': { aria: '選擇日期', checkin: '入住', checkout: '退房', adults: '人數', guest: '位', guests: '位' },
  ko: { aria: '날짜 선택', checkin: '체크인', checkout: '체크아웃', adults: '인원', guest: '명', guests: '명' },
  fr: { aria: 'Choisissez vos dates', checkin: 'Arrivée', checkout: 'Départ', adults: 'Voyageurs', guest: 'voyageur', guests: 'voyageurs' },
  it: { aria: 'Scegli le date', checkin: 'Check-in', checkout: 'Check-out', adults: 'Ospiti', guest: 'ospite', guests: 'ospiti' },
  nl: { aria: 'Kies uw datums', checkin: 'Inchecken', checkout: 'Uitchecken', adults: 'Gasten', guest: 'gast', guests: 'gasten' },
  sv: { aria: 'Välj datum', checkin: 'Incheckning', checkout: 'Utcheckning', adults: 'Gäster', guest: 'gäst', guests: 'gäster' },
}

export default function StayDateBar({
  value,
  onChange,
}: {
  value: StayDates
  onChange: (next: StayDates) => void
}) {
  const lang = useLang()
  const c = COPY[lang]
  const today = isoDay(new Date())
  const checkin = value.checkin ?? ''
  const checkout = value.checkout ?? ''
  const adults = value.adults ?? 2

  return (
    <fieldset className="st-paivat" aria-label={c.aria}>
      <div className="st-kentat st-kentat--3">
        <Kentta nimi={c.checkin}>
          <input type="date" value={checkin} min={today} onChange={(e) => onChange(uusiTulo(value, e.target.value))} onBlur={() => onChange(kelvolliset(value))} />
        </Kentta>
        <Kentta nimi={c.checkout}>
          <input type="date" value={checkout} min={/^\d{4}-\d{2}-\d{2}$/.test(checkin) ? addDays(checkin, 1) : today} onChange={(e) => onChange({ ...value, checkout: e.target.value })} onBlur={() => onChange(kelvolliset(value))} />
        </Kentta>
        <Kentta nimi={c.adults} valitsin>
          <select value={adults} onChange={(e) => onChange({ ...value, adults: Number(e.target.value) })}>
            {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n} {n === 1 ? c.guest : c.guests}</option>)}
          </select>
        </Kentta>
      </div>
    </fieldset>
  )
}
