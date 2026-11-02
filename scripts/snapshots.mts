/**
 * Screenshot regression: photographs every docs demo (each `[data-demo]` box) and compares it with
 * its baseline in tests/snapshots/, pixel by pixel. A change to a token (the slant, an outline
 * weight, a colour) shows up here as the demos it moved. Needs the dev server.
 *
 *   pnpm snapshots                      compare every demo with its baseline
 *   pnpm snapshots --update             write the baselines (after a change you meant)
 *   pnpm snapshots button-variants      only these demos
 *   pnpm snapshots --base http://localhost:4378
 *   pnpm snapshots --mobile             at a phone's width (375), against tests/snapshots/375/
 *
 * Motion is held still (reduced motion, no transitions or animations) so a photo is the same each
 * time. A few demos change by themselves (a progress bar on a timer, a calendar that marks today)
 * and are left out. Differences are written as images to $TMPDIR/zzzui-snapshots/.
 */
import { spawn } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const PORT = 9336;
const args = process.argv.slice(2);
const MOBILE = args.includes("--mobile");
const WIDTH = MOBILE ? 375 : 1280;
const DIR = MOBILE ? "tests/snapshots/375" : "tests/snapshots";
const DIFFS = join(tmpdir(), "zzzui-snapshots");
/** Demos that move by themselves. */
const SKIP = new Set(["progress-kinds", "calendar-shift"]);
/** Share of a demo's pixels that may differ (anti-aliasing) before it counts as changed. */
const TOLERANCE = 0.001;

const UPDATE = args.includes("--update");
const baseFlag = args.indexOf("--base");
const BASE = baseFlag >= 0 ? args[baseFlag + 1] : "http://localhost:4374";
const only = new Set(
  args.filter((arg, i) => !arg.startsWith("--") && args[i - 1] !== "--base"),
);

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function docsPages(): Promise<string[]> {
  const sitemap = await fetch(`${BASE}/sitemap.xml`).then((r) => r.text());
  return [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map(([, url]) => new URL(url).pathname)
    .filter((path) => path.startsWith("/docs/"));
}

mkdirSync(DIR, { recursive: true });
mkdirSync(DIFFS, { recursive: true });
const profile = mkdtempSync(join(tmpdir(), "zzzui-snap-"));
const chrome = spawn(
  CHROME,
  [
    "--headless",
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${profile}`,
    "--hide-scrollbars",
    "--force-color-profile=srgb",
    `--window-size=${WIDTH},900`,
    "about:blank",
  ],
  { stdio: "ignore" },
);

const changed: string[] = [];
const added: string[] = [];
let checked = 0;
try {
  let target: { webSocketDebuggerUrl: string } | undefined;
  for (let i = 0; i < 100 && !target; i++) {
    await wait(200);
    target = await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, {
      method: "PUT",
    })
      .then((r) => r.json())
      .catch(() => undefined);
  }
  if (!target) throw new Error("Chrome's DevTools endpoint never came up");

  const socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve) => socket.addEventListener("open", resolve));
  let next = 0;
  const pending = new Map<number, (result: unknown) => void>();
  socket.addEventListener("message", (event) => {
    const message = JSON.parse(String(event.data));
    pending.get(message.id)?.(message.result);
  });
  // a page whose renderer died never answers: give up after a minute instead of waiting for ever
  let current = "";
  const send = <T,>(method: string, params: object = {}) =>
    new Promise<T>((resolve, reject) => {
      const id = ++next;
      const timer = setTimeout(() => {
        pending.delete(id);
        reject(new Error(`no answer to ${method} on ${current} after 60s`));
      }, 60_000);
      pending.set(id, (result) => {
        clearTimeout(timer);
        (resolve as (result: unknown) => void)(result);
      });
      socket.send(JSON.stringify({ id, method, params }));
    });
  const evaluate = async <T,>(expression: string) =>
    (
      await send<{ result: { value: T } }>("Runtime.evaluate", {
        expression,
        awaitPromise: true,
        returnByValue: true,
      })
    ).result.value;

  await send("Emulation.setDeviceMetricsOverride", {
    width: WIDTH,
    height: 900,
    deviceScaleFactor: 1,
    mobile: MOBILE,
  });
  await send("Emulation.setEmulatedMedia", {
    features: [{ name: "prefers-reduced-motion", value: "reduce" }],
  });

  // with names given, only the pages they can be on: a demo is named after its page
  // ("button-variants"), a block after its block ("block-hud" on /docs/blocks/hud), a chart after
  // its type ("chart-bar-stacked" on /docs/charts/bar)
  const pages = (await docsPages()).filter((path) => {
    const slug = path.slice("/docs/".length);
    return (
      only.size === 0 ||
      [...only].some(
        (name) =>
          name.startsWith(`${slug}-`) ||
          name === `block-${slug.replace(/^blocks\//, "")}` ||
          name.startsWith(`chart-${slug.replace(/^charts\//, "")}-`),
      )
    );
  });
  for (const path of pages) {
    current = path;
    await send("Page.navigate", { url: `${BASE}${path}` });
    // wait for the page itself, not a fixed time: a slow server must not hand a half-loaded page on
    for (let i = 0; i < 60; i++) {
      if ((await evaluate<string>("document.readyState")) === "complete") break;
      await wait(250);
    }
    await wait(1500);
    await evaluate(
      "(async () => { const s = document.createElement('style'); s.textContent = '*, *::before, *::after { transition: none !important; animation: none !important; caret-color: transparent !important; } nextjs-portal { display: none !important; }'; document.head.append(s); await document.fonts.ready; })()",
    );
    await wait(1200); // charts and carousels settle
    // a chart sizes itself from its box after a ResizeObserver round, late on a busy machine:
    // wait until every chart fills its box and the sizes hold still for two looks
    let last = "";
    for (let i = 0; i < 40; i++) {
      const sizes = await evaluate<string>(
        "[...document.querySelectorAll('.recharts-responsive-container')].map((box) => { const chart = box.querySelector('.recharts-wrapper'); if (!chart) return 'none'; const b = box.getBoundingClientRect(), c = chart.getBoundingClientRect(); return Math.abs(b.width - c.width) > 1 ? 'off' : Math.round(c.width) + 'x' + Math.round(c.height); }).join(' ')",
      );
      if (sizes === last && !/none|off/.test(sizes)) break;
      last = sizes;
      await wait(300);
    }
    const demos = await evaluate<
      { name: string; x: number; y: number; w: number; h: number }[]
    >(
      "[...document.querySelectorAll('[data-demo]')].map((el) => { const r = el.getBoundingClientRect(); return { name: el.getAttribute('data-demo'), x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height }; })",
    );
    for (const demo of demos) {
      if (SKIP.has(demo.name)) continue;
      if (only.size > 0 && !only.has(demo.name)) continue;
      // photograph a demo where it is on screen: a chart below the fold is painted from a stale
      // frame when captured beyond the viewport; leave room above it for the sticky header
      const photograph = async () => {
        const top = await evaluate<number>(
          `(async () => { scrollTo(0, ${demo.y - 160}); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); return scrollY; })()`,
        );
        await wait(150);
        const { data } = await send<{ data: string }>(
          "Page.captureScreenshot",
          {
            format: "png",
            captureBeyondViewport: demo.h > 900 - (demo.y - top),
            clip: {
              x: demo.x,
              y: demo.y,
              width: Math.ceil(demo.w),
              height: Math.ceil(demo.h),
              scale: 1,
            },
          },
        );
        return Buffer.from(data, "base64");
      };
      let shot = await photograph();
      const file = join(DIR, `${demo.name}.png`);
      checked++;
      if (UPDATE || !existsSync(file)) {
        if (!existsSync(file)) added.push(demo.name);
        writeFileSync(file, shot);
        continue;
      }
      const before = PNG.sync.read(readFileSync(file));
      /** How this photo differs from the baseline, or null when it matches. */
      const differs = (shot: Buffer) => {
        const after = PNG.sync.read(shot);
        if (before.width !== after.width || before.height !== after.height)
          return {
            label: `${demo.name} (size ${before.width}×${before.height} → ${after.width}×${after.height})`,
          };
        const diff = new PNG({ width: after.width, height: after.height });
        const pixels = pixelmatch(
          before.data,
          after.data,
          diff.data,
          after.width,
          after.height,
          { threshold: 0.1 },
        );
        return pixels / (after.width * after.height) > TOLERANCE
          ? { label: `${demo.name} (${pixels} px)`, diff }
          : null;
      };
      // a busy machine can hand over a frame from before the page settled: a demo counts as
      // changed only when it still differs a second and a third time (a real change always does)
      let found = differs(shot);
      for (let retry = 0; found && retry < 2; retry++) {
        await wait(1000);
        shot = await photograph();
        found = differs(shot);
      }
      if (found) {
        changed.push(found.label);
        if (found.diff)
          writeFileSync(
            join(DIFFS, `${demo.name}.diff.png`),
            PNG.sync.write(found.diff),
          );
        writeFileSync(join(DIFFS, `${demo.name}.after.png`), shot);
      }
    }
    process.stdout.write(".");
  }
  process.stdout.write("\n");
  socket.close();
} finally {
  const exited = new Promise((resolve) => chrome.once("exit", resolve));
  chrome.kill();
  await exited;
  rmSync(profile, {
    recursive: true,
    force: true,
    maxRetries: 5,
    retryDelay: 200,
  });
}

if (UPDATE) console.log(`${checked} baselines written to ${DIR}`);
else {
  if (added.length) console.log(`new baselines: ${added.join(", ")}`);
  if (changed.length) {
    console.log(`changed (diffs in ${DIFFS}):\n  ${changed.join("\n  ")}`);
    console.log(`\n${checked} demos · ${changed.length} changed`);
    process.exit(1);
  }
  console.log(`${checked} demos · none changed`);
}
