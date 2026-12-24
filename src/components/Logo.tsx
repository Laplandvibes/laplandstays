import type { CSSProperties } from 'react';

/**
 * Yläpalkin sanamerkki (uusi logo, Vesa 20.12.2026 "logo kyllä"). Tiedosto on virallinen kopio kansiosta Shared/brandi/sivustot:
 * public/brand/laplandstays-tummalle.svg siniselle pohjalle. Ei piirretä eikä kirjoiteta fontilla. Leveys em-yksikköinä niin, että
 * korkeus on sama kuin muilla sivustoilla, ja koko puhelimella vapaan tilan mukaan (shared/uusiIlme/ylapalkki.css, .lv-wm).
 */
const SUHDE = 4.6;

export default function Logo() {
  return (
    <span translate="no" className="notranslate lv-wm text-3xl leading-none inline-block" data-lv-sanamerkki="" style={{ '--lv-wm-k': SUHDE } as CSSProperties}>
      <img src="/brand/laplandstays-tummalle.svg" alt="" width={1179} height={142} draggable={false} style={{ width: `${SUHDE}em`, maxWidth: 'none', height: 'auto', display: 'inline-block', verticalAlign: 'middle' }} />
      <span className="sr-only">#LAPLANDSTAYS</span>
    </span>
  );
}
