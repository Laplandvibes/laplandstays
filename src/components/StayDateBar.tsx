import { useLang, type Lang } from '../i18n/useLang'
import type { StayDates } from '../lib/affiliate'

/**
 * Kevyt päivävalitsin hotellikorttien yhteyteen (21.12.2026).
 * Lukija valitsee saapumisen, lähdön ja aikuisten määrän ennen kuin siirtyy
 * kumppanin varauskalenteriin. Valitut päivät välitetään propertyLodgingLinkin
 * query-parametreina (checkin, checkout, adults), eikä kohde avaudu valmiiksi
 * väärillä päivillä.
 */

export function isoDay(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function defaultStayDates(): StayDates {
  const start = new Date()
  start.setDate(start.getDate() + 14)
  const end = new Date(start)
  end.setDate(end.getDate() + 4)
  return { checkin: isoDay(start), checkout: isoDay(end), adults: 2 }
}

const COPY: Record<Lang, { aria: string; checkin: string; checkout: string; adults: string; guest: string; guests: string }> = {
  en: { aria: 'Choose your dates', checkin: 'Check in', checkout: 'Check out', adults: 'Guests', guest: 'guest', guests: 'guests' },
  fi: { aria: 'Valitse päivät', checkin: 'Saapuminen', checkout: 'Lähtö', adults: 'Aikuiset', guest: 'aikuinen', guests: 'aikuista' },
  de: { aria: 'Reisedaten wählen', checkin: 'Anreise', checkout: 'Abreise', adults: 'Gäste', guest: 'Gast', guests: 'Gäste' },
  ja: { aria: '日程を選択', checkin: 'チェックイン', checkout: 'チェックアウト', adults: '人数', guest: '名', guests: '名' },
  es: { aria: 'Elija sus fechas', checkin: 'Entrada', checkout: 'Salida', adults: 'Huéspedes', guest: 'huésped', guests: 'huéspedes' },
  'pt-BR': { aria: 'Escolha as datas', checkin: 'Check-in', checkout: 'Check-out', adults: 'Hóspedes', guest: 'hóspede', guests: 'hóspedes' },
  'zh-CN': { aria: '选择日期', checkin: '入住', checkout: '退房', adults: '人数', guest: '位', guests: '位' },
  ko: { aria: '날짜 선택', checkin: '체크인', checkout: '체크아웃', adults: '인원', guest: '명', guests: '명' },
  fr: { aria: 'Choisissez vos dates', checkin: 'Arrivée', checkout: 'Départ', adults: 'Voyageurs', guest: 'voyageur', guests: 'voyageurs' },
  it: { aria: 'Scegli le date', checkin: 'Check-in', checkout: 'Check-out', adults: 'Ospiti', guest: 'ospite', guests: 'ospiti' },
  nl: { aria: 'Kies uw datums', checkin: 'Inchecken', checkout: 'Uitchecken', adults: 'Gasten', guest: 'gast', guests: 'gasten' },
  sv: { aria: 'Välj datum', checkin: 'Incheckning', checkout: 'Utcheckning', adults: 'Gäster', guest: 'gäst', guests: 'gäster' },
}

function addDays(iso: string, days: number): string {
  const [y, m, d] = iso.split('-').map(Number)
  const date = new Date(y, (m ?? 1) - 1, d ?? 1)
  date.setDate(date.getDate() + days)
  return isoDay(date)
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

  const labelCls = 'block text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal/60'
  const fieldCls =
    'mt-1 w-full rounded-xl border border-charcoal/15 bg-white px-3 py-2.5 text-sm text-night focus:border-pink focus:outline-none focus:ring-2 focus:ring-pink/25'

  return (
    <fieldset className="rounded-2xl border border-pink/15 bg-white p-4 sm:p-5" aria-label={c.aria}>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:items-end">
        <label className="block">
          <span className={labelCls}>{c.checkin}</span>
          <input
            type="date"
            className={fieldCls}
            value={checkin}
            min={today}
            onChange={(e) => {
              const nextIn = e.target.value
              const nextOut = checkout && checkout > nextIn ? checkout : addDays(nextIn, 2)
              onChange({ ...value, checkin: nextIn, checkout: nextOut })
            }}
          />
        </label>
        <label className="block">
          <span className={labelCls}>{c.checkout}</span>
          <input
            type="date"
            className={fieldCls}
            value={checkout}
            min={checkin ? addDays(checkin, 1) : today}
            onChange={(e) => onChange({ ...value, checkout: e.target.value })}
          />
        </label>
        <label className="block col-span-2 sm:col-span-1">
          <span className={labelCls}>{c.adults}</span>
          <select
            className={fieldCls}
            value={adults}
            onChange={(e) => onChange({ ...value, adults: Number(e.target.value) })}
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? c.guest : c.guests}
              </option>
            ))}
          </select>
        </label>
      </div>
    </fieldset>
  )
}
