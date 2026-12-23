// Dag 9 · Ett kontrollerat formulär med validering.
// Regler vi följer: varje fält har en label, fel visas i text (inte bara färg), och fel kopplas till fältet med aria-describedby.
//
// UPPGIFT (gör i den här ordningen):
//   1. State: formular (start: tomtFormular), forsoktSkicka (false), skapad (string | null, null).
//   2. fel = validera(formular);  synligaFel = forsoktSkicka ? fel : {};
//   3. hanteraAndring: const { name, value } = e.target; setFormular({ ...formular, [name]: value }); setSkapad(null);
//      Koppla till alla fyra fält: value={formular.xxx} onChange={hanteraAndring}  (name="namn" | "kategori" | "pris" | "agare")
//   4. hanteraSkicka: e.preventDefault(); setForsoktSkicka(true); om !arGiltigt(fel) → return;
//      annars onSkapa(formular); setSkapad(formular.namn.trim()); setFormular(tomtFormular); setForsoktSkicka(false);
//   5. Fel under varje fält: <p id="fel-namn" className="formular__fel">{synligaFel.namn}</p> (och fel-kategori, fel-pris, fel-agare)
//      samt på fältet: aria-invalid={synligaFel.namn ? true : undefined} aria-describedby={synligaFel.namn ? "fel-namn" : undefined}
//   6. Sammanfattning överst när antalFel > 0: <p role="alert">Rätta {antalFel} fel innan du skickar.</p>
//   7. Efter lyckad sändning: <p role="status">Tack! {skapad} är utlagd.</p>
//   8. <form onSubmit={hanteraSkicka} noValidate> och <Button type="submit">Lägg ut prylen</Button>
import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import type { PrylFormular } from '../types.ts'
import { kategorier } from '../data/kategorier.ts'
import { arGiltigt, tomtFormular, validera } from '../utils/validera.ts'
import Button from './Button.tsx'

type NyPrylFormularProps = {
  onSkapa: (formular: PrylFormular) => void
}

export default function NyPrylFormular({ onSkapa }: NyPrylFormularProps) {
  const [formular, setFormular] = useState<PrylFormular>(tomtFormular)
  const [forsoktSkicka, setForsoktSkicka] = useState(false)
  const [skapad, setSkapad] = useState<string | null>(null)

  const fel = validera(formular)
  const synligaFel = forsoktSkicka ? fel : {}
  const antalFel = Object.keys(synligaFel).length

  function hanteraAndring(
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target
    setFormular({ ...formular, [name]: value })
    setSkapad(null)
  }

  function hanteraSkicka(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setForsoktSkicka(true)
    if (!arGiltigt(fel)) {
      return
    }
    onSkapa(formular)
    setSkapad(formular.namn.trim())
    setFormular(tomtFormular)
    setForsoktSkicka(false)
  }
  return (
    <form
      className="formular"
      aria-label="Lägg ut en pryl"
      onSubmit={hanteraSkicka}
      noValidate
    >
      {antalFel > 0 && (
        <p role="alert">Rätta {antalFel} fel innan du skickar.</p>
      )}
      {skapad && <p role="status">Tack! {skapad} är utlagd.</p>}

      <label>
        Namn på prylen
        <input
          name="namn"
          type="text"
          value={formular.namn}
          onChange={hanteraAndring}
          aria-invalid={synligaFel.namn ? true : undefined}
          aria-describedby={synligaFel.namn ? 'fel-namn' : undefined}
        />
      </label>
      {synligaFel.namn && (
        <p id="fel-namn" className="formular__fel">
          {synligaFel.namn}
        </p>
      )}

      <label>
        Kategori
        <select
          name="kategori"
          value={formular.kategori}
          onChange={hanteraAndring}
          aria-invalid={synligaFel.kategori ? true : undefined}
          aria-describedby={synligaFel.kategori ? 'fel-kategori' : undefined}
        >
          <option value="">Välj kategori…</option>
          {kategorier.map((k) => (
            <option key={k} value={k}>
              {k}
            </option>
          ))}
        </select>
      </label>
      {synligaFel.kategori && (
        <p id="fel-kategori" className="formular__fel">
          {synligaFel.kategori}
        </p>
      )}

      <label>
        Pris per dag (kr)
        <input
          name="pris"
          type="text"
          inputMode="numeric"
          value={formular.pris}
          onChange={hanteraAndring}
          aria-invalid={synligaFel.pris ? true : undefined}
          aria-describedby={synligaFel.pris ? 'fel-pris' : undefined}
        />
      </label>
      {synligaFel.pris && (
        <p id="fel-pris" className="formular__fel">
          {synligaFel.pris}
        </p>
      )}

      <label>
        Ditt namn
        <input
          name="agare"
          type="text"
          value={formular.agare}
          onChange={hanteraAndring}
          aria-invalid={synligaFel.agare ? true : undefined}
          aria-describedby={synligaFel.agare ? 'fel-agare' : undefined}
        />
      </label>
      {synligaFel.agare && (
        <p id="fel-agare" className="formular__fel">
          {synligaFel.agare}
        </p>
      )}

      <Button type="submit">Lägg ut prylen</Button>
    </form>
  )
}
