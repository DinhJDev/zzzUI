import { Fragment } from "react";
import { getLang, pick } from "@/lib/i18n/server";
import { A11Y } from "../_lib/a11y";
import { DocSection, Prose } from "./doc";

/** How a key is shown: arrows as arrows, the rest by name. */
const shown: Record<string, string> = {
  ArrowUp: "↑",
  ArrowDown: "↓",
  ArrowLeft: "←",
  ArrowRight: "→",
  Escape: "Esc",
  PageUp: "Page Up",
  PageDown: "Page Down",
};

function Keys({ keys }: { keys: string[] }) {
  return (
    <span className="flex flex-wrap items-center gap-1.5">
      {keys.map((combo, i) => (
        <Fragment key={combo}>
          {i > 0 ? <span className="text-zero-text-3">/</span> : null}
          {combo.split("+").map((key, j) => (
            <Fragment key={key}>
              {j > 0 ? <span className="text-zero-text-3">+</span> : null}
              <kbd className="inline-grid h-6 min-w-6 place-items-center rounded-[min(var(--zero-radius-box),0.25rem)] border-(length:--zero-stroke-thin) border-zero-line bg-zero-raised px-1.5 font-bold font-zero-text text-zero-text text-zero-xs not-italic">
                {shown[key] ?? key}
              </kbd>
            </Fragment>
          ))}
        </Fragment>
      ))}
    </span>
  );
}

/**
 * A component page's "Keyboard and accessibility" section, from the table in _lib/a11y.ts: the
 * keys and what they do, then what the component provides and what is left to the page.
 */
export function A11ySection({ slug }: { slug: string }) {
  const entry = A11Y[slug];
  if (!entry) return null;
  const lang = getLang();
  return (
    <DocSection id="accessibility">
      {entry.keys.length > 0 ? (
        <section
          aria-label={pick({ en: "Keys", zh: "按键" })}
          // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrolling region must be reachable from the keyboard
          tabIndex={0}
          className="overflow-x-auto rounded-zero-box border-(length:--zero-stroke-thin) border-zero-line outline-none focus-visible:outline-solid focus-visible:outline-(length:--zero-stroke-thin) focus-visible:outline-zero-focus focus-visible:-outline-offset-2"
        >
          <table className="w-full min-w-[28rem] border-collapse text-left text-zero-sm">
            <thead className="bg-zero-void font-bold font-zero text-zero-text-3 text-zero-xs uppercase italic tracking-[0.08em]">
              <tr>
                <th className="w-[14rem] px-4 py-2.5">
                  {pick({ en: "Key", zh: "按键" })}
                </th>
                <th className="px-4 py-2.5">
                  {pick({ en: "What it does", zh: "作用" })}
                </th>
              </tr>
            </thead>
            <tbody>
              {entry.keys.map((row) => (
                <tr
                  key={row.keys.join()}
                  className="border-zero-line border-t-(length:--zero-stroke-thin) align-top"
                >
                  <td className="px-4 py-3">
                    <Keys keys={row.keys} />
                  </td>
                  <td className="px-4 py-3 font-medium font-zero-text text-zero-text-2">
                    {row[lang]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ) : null}
      {entry.notes.length > 0 ? (
        <Prose>
          <ul>
            {entry.notes.map((note) => (
              <li key={note.en}>{note[lang]}</li>
            ))}
          </ul>
        </Prose>
      ) : null}
    </DocSection>
  );
}
