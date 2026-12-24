/**
 * EditorsPickChip — ansaittu toimituksellinen kärkimerkintä. EI MYYNNISSÄ.
 *
 * Tämä on tuotteistuksen (Vesa 2026-07-26) toinen puoli: nimettyjen kohteiden
 * isot ilmaiset pinnat saivat kärkeensä myytävän Esittelykumppani-paikan
 * (`FeaturedPartnerSlot`), ja toimituksellinen kärkivalinta kutistui
 * normaalikortin kokoiseksi chipiksi. Chipin arvo on nimenomaan se ettei sitä
 * voi ostaa — jos sen saisi rahalla, koko sivuston suositus menettäisi
 * merkityksensä ja samalla myytävän paikan hinnan peruste.
 *
 * Valinta johdetaan datasta: `bestGoogleRated` (src/data/properties.ts)
 * palauttaa pinnan parhaan AIDON Google-arvion (tasapelissä suurempi
 * arvostelumäärä). Chippiä EI renderöidä kun kelvollista arviodataa on alle
 * kahdella kohteella — eikä myöskään jos jokin pinnan kortti näyttää
 * korkeampaa arviota kuin voittaja.
 *
 * `note` on NÄKYVÄ perustelurivi ("Sivun paras Google-arvio · Tarkistettu
 * 26.7.2026"). Väite "pinnan paras arvio" on tarkistettavissa vain jos lukija
 * näkee myös muiden korttien arviot (`GoogleRatingRow` renderöidään pinnan
 * JOKAISEEN korttiin) ja tietää milloin luvut on haettu.
 *
 * Visuaalinen ero maksettuun paikkaan on tarkoituksellinen: maksettu = pinkki
 * "Mainos"-pilleri, ansaittu = lumi/amber ilman pinkkiä.
 */
export default function EditorsPickChip({ label, reason, note }: {
  label: string
  reason: string
  /** Näkyvä perustelu, esim. "Sivun paras Google-arvio, Tarkistettu 26.7.2026". */
  note?: string
}) {
  return (
    <span className="st-valinta" title={reason} data-editors-pick="earned">
      <b>{label}</b>
      {note ? <span data-editors-pick-note="">{note}</span> : <span className="sr-only">{reason}</span>}
    </span>
  )
}
