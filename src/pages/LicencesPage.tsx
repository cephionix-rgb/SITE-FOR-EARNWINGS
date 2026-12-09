import { Scale } from "lucide-react";
import { LegalShell, Section, Callout } from "../components/Legal";
import {
  CREDITS,
  CREDITS_CATEGORIES,
  CREDITS_INTRO,
  CREDITS_SOURCE_OFFER,
  CREDITS_UPDATED,
} from "../content/legal";

// Rendered from src/content/legal.js (CREDITS). Edit the list there, not here.
// These notices live only on the website; the app itself names no suppliers.

const slug = (c: string) => c.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export function LicencesPage() {
  return (
    <LegalShell
      eyebrow="Legal"
      title="Licences"
      intro={CREDITS_INTRO}
      updated={CREDITS_UPDATED}
    >
      <Callout icon={Scale} title="Getting the source">
        <p>{CREDITS_SOURCE_OFFER}</p>
      </Callout>

      {CREDITS_CATEGORIES.map((cat) => {
        const items = CREDITS.filter((c) => c.category === cat);
        if (!items.length) return null;
        return (
          <Section key={cat} title={cat} id={slug(cat)}>
            <ul className="flex flex-col gap-3 text-[13.5px] leading-relaxed" style={{ color: "#2b3f66" }}>
              {items.map((c) => (
                <li key={c.id} id={c.id} className="break-words scroll-mt-28">
                  <strong style={{ color: "#0D1629" }}>{c.name}</strong>
                  <span style={{ color: "#5c6f96" }}> · {c.usedFor}</span>
                  <br />
                  {c.attribution}.{" "}
                  Licence:{" "}
                  <a href={c.licenceUrl} target="_blank" rel="noopener noreferrer" className="underline">{c.licence}</a>
                  {c.sourceUrl ? (
                    <>
                      {" · "}
                      <a href={c.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline">source</a>
                    </>
                  ) : null}
                  {c.notes ? <span className="block text-[12.5px]" style={{ color: "#5c6f96" }}>{c.notes}</span> : null}
                </li>
              ))}
            </ul>
          </Section>
        );
      })}
    </LegalShell>
  );
}
