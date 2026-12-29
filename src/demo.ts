// Development-only UI fixtures (npm run dev, then open /?demo).
// Never imported by a production build. The files are pretend; their photos are
// the ones in samples/.
import { mockIPC, mockWindows } from "@tauri-apps/api/mocks";
import type { Browse, Edit, Item } from "./lib/workbench";
import ratios from "./samples/ratios.json";

type Seed = [
  name: string,
  folder: string,
  photo: string,
  date: string,
  mb: number,
  tags?: string[],
  decision?: Item["decision"],
  print?: boolean,
];
const R = "/Volumes/Memories";
const LISBON = "Trips/Lisbon 2025";
const seeds: Seed[] = [
  ["IMG_4102.HEIC", LISBON, "lisbon-roofs", "2025-09-14T18:40", 3.1, ["Lisbon"], "keep", true],
  ["IMG_4103.HEIC", LISBON, "lisbon-street", "2025-09-14T18:55", 3.0, ["Lisbon"]],
  ["IMG_4104.HEIC", LISBON, "lisbon-alley", "2025-09-14T19:02", 2.6, ["Lisbon"]],
  ["IMG_4118.HEIC", LISBON, "lisbon-tram", "2025-09-15T10:20", 3.3, ["Lisbon", "Tram", "To frame"], "keep", true],
  ["IMG_4120.HEIC", LISBON, "lisbon-coffee", "2025-09-15T11:10", 2.2, ["Lisbon"]],
  ["IMG_4127.HEIC", LISBON, "lisbon-tower", "2025-09-15T16:05", 2.7, ["Lisbon"], "keep"],
  ["IMG_4131.MOV", LISBON, "parasols", "2025-09-15T19:35", 412, ["Lisbon"]],
  ["DSCF8102.RAF", "Camera roll", "lake-still", "2025-10-02T07:12", 48.3, [], "maybe"],
  ["DSCF8102.JPG", "Camera roll", "lake-still", "2025-10-02T07:12", 11.4, ["To frame"], "keep", true],
  ["DSCF8109.JPG", "Camera roll", "lake-blue", "2025-10-02T10:05", 11.1],
  ["DSCF8117.JPG", "Camera roll", "boardwalk", "2025-10-02T11:30", 10.9],
  ["DSCF8120.JPG", "Camera roll", "pines", "2025-10-02T11:48", 10.7, [], "maybe"],
  ["DSCF8126.JPG", "Camera roll", "autumn", "2025-10-19T09:02", 10.8],
  ["DSCF8131.JPG", "Camera roll", "autumn-road", "2025-10-19T09:40", 11.6, [], "keep"],
  ["IMG_2041.HEIC", "Family", "baking", "2025-12-23T15:20", 2.9, ["Grandma"], "keep", true],
  ["IMG_2042.HEIC", "Family", "baking-2", "2025-12-23T15:31", 2.8, ["Grandma"]],
  ["IMG_2043.HEIC", "Family", "baking-3", "2025-12-23T15:31", 2.8, ["Grandma"], "dispose"],
  ["IMG_2061.HEIC", "Family", "fireworks", "2026-01-01T00:02", 3.4],
  ["IMG_2062.HEIC", "Family", "fireworks-2", "2026-01-01T00:04", 3.3],
  ["Screenshot 2026-01-08 at 09.14.png", "Camera roll", "shot-1", "2026-01-08T09:14", 1.4],
  ["Screenshot 2026-01-19 at 22.40.png", "Camera roll", "shot-2", "2026-01-19T22:40", 1.6, [], "dispose"],
  ["Scan_0004.jpg", "Scans", "old-tram", "2026-01-21T11:00", 4.8, ["Old photos"], "keep"],
  ["Scan_0005.jpg", "Scans", "old-street", "2026-01-21T11:01", 4.7, ["Old photos"]],
  ["Scan_0006.jpg", "Scans", "old-town", "2026-01-21T11:03", 4.9, ["Old photos"]],
  ["IMG_5530.HEIC", "Garden", "narcissus", "2026-03-30T10:12", 2.7, ["Garden"]],
  ["IMG_5531.HEIC", "Garden", "tulip", "2026-03-30T10:20", 2.7, ["Garden"]],
  ["IMG_5547.HEIC", "Garden", "azalea", "2026-04-11T09:30", 2.5, ["Garden", "To frame"], "keep", true],
  ["DSCF9001.JPG", "Camera roll", "lake-dusk", "2026-05-03T20:40", 12.1],
  ["DSCF9002.JPG", "Camera roll", "lake-dusk-2", "2026-05-03T20:46", 12.0],
  ["DSCF9010.RAF", "Camera roll", "peak", "2026-05-04T05:20", 51.2],
  ["DSCF9014.JPG", "Camera roll", "stream", "2026-05-04T08:12", 11.9],
  ["IMG_6011.HEIC", "Family", "table", "2026-06-07T12:30", 2.3],
  ["IMG_6012.HEIC", "Family", "father", "2026-06-07T19:44", 2.6, ["Grandpa"], "keep"],
  ["IMG_6141.HEIC", "Family", "shore", "2026-07-12T20:05", 2.8, ["Beach"]],
  ["IMG_6150.MOV", "Family", "shore-walk", "2026-07-12T20:10", 220, ["Beach"]],
  ["DSCF9210.JPG", "Camera roll", "lake-snow", "2026-07-28T11:15", 12.4],
  ["IMG_7002.HEIC", "Family", "field", "2026-08-15T17:30", 3.2],
  ["IMG_7010.HEIC", "Garden", "dahlia", "2026-09-02T08:15", 2.6, ["Garden"]],
  ["IMG_7012.HEIC", "Garden", "hydrangea", "2026-09-02T08:18", 2.6, ["Garden"]],
  ["IMG_7015.HEIC", "Garden", "daisies", "2026-09-02T08:21", 2.9, ["Garden"]],
  ["IMG_7016.HEIC", "Garden", "yellow", "2026-09-02T08:25", 2.8, ["Garden"]],
  ["DSCF9300.JPG", "Camera roll", "crossing", "2026-10-18T19:44", 11.6],
  ["DSCF9301.JPG", "Camera roll", "highway", "2026-10-18T20:15", 11.5, [], "maybe"],
  ["IMG_8020.HEIC", "Family", "cake", "2026-11-23T16:00", 2.5, ["Birthday"], "keep"],
  ["Birthday candles.MOV", "Family", "candles", "2026-11-23T17:46", 1380, ["Birthday"]],
  ["IMG_8021.HEIC", "Family", "cake-dark", "2026-11-23T17:48", 2.7, ["Birthday"]],
  ["IMG_8024.HEIC", "Family", "candle", "2026-11-23T18:02", 2.7, ["Birthday"]],
  ["IMG_8090.HEIC", "Family", "bowl", "2026-12-12T09:20", 2.9],
  ["Screenshot 2026-12-14 at 08.01.png", "Downloads", "shot-3", "2026-12-14T08:01", 1.5],
  ["Old phone backup.zip", "Downloads", "", "", 2100],
  ["Lease 2024.pdf", "Downloads", "", "", 0.4],
  ["IMG_2041 copy.HEIC", "Downloads", "baking", "2025-12-23T15:20", 2.9],
  ["DSCF8102 (1).JPG", "Downloads", "lake-still", "2025-10-02T07:12", 11.4],
];
// Real photographs, free of copyright. Credits are in samples/README.md.
const photos = import.meta.glob<string>("./samples/*.webp", { eager: true, query: "?url", import: "default" });
const photoOf = new Map<number, string>();
let items: Item[] = seeds.map(
  ([name, folder, photo, date, mb, tags = [], decision = "", print = false], index) => {
    const ext = name.split(".").pop()!.toLowerCase();
    const id = index + 1;
    photoOf.set(id, photo);
    // Each file is as large as its camera makes them, in the shape of its photo.
    const ratio = (ratios as Record<string, number>)[photo] ?? 0;
    const long = name.startsWith("DSCF") ? 6240 : name.startsWith("Screenshot") ? 2556 : 4032;
    const w = ratio ? Math.round(ratio >= 1 ? long : long * ratio) : 0;
    const h = ratio ? Math.round(ratio >= 1 ? long / ratio : long) : 0;
    return {
      id,
      path: `${R}/${folder}/${name}`,
      folder: `${R}/${folder}`,
      name,
      ext,
      kind: ext === "mov" ? "video" : ["zip", "pdf"].includes(ext) ? "file" : "image",
      size: Math.round(mb * 1_000_000),
      mtime: 1234,
      date_taken: date || null,
      year: date ? Number(date.slice(0, 4)) : null,
      folder_year: null,
      device_make: ext === "raf" || name.startsWith("DSCF") ? "FUJIFILM" : ext === "heic" ? "Apple" : null,
      device_model: name.startsWith("DSCF") ? "X-T5" : ext === "heic" ? (index % 3 ? "iPhone 15 Pro" : "iPhone 12") : null,
      width: w || null,
      height: h || null,
      source: "fixture",
      decision,
      rating: null,
      missing: false,
      tags: tags.map((t) => ({ name: t, category: t === "To frame" ? "collection" : "tag" })),
      print,
      screenshot: name.startsWith("Screenshot"),
    };
  },
);

const picture = (id: number) => Promise.resolve(photos[`./samples/${photoOf.get(id)}.webp`] ?? "");

let printed = 0;
let appleAsked = false;
const queue = new Map<string, number>();
const history: Item[][] = [];
const folders = () => {
  const map = new Map<string, { bytes: number; count: number }>();
  for (const i of items) {
    // Every ancestor up to the source root, as the Rust side reports them.
    const bits = i.folder.split("/");
    for (let n = R.split("/").length; n <= bits.length; n++) {
      const path = bits.slice(0, n).join("/");
      const f = map.get(path) ?? { bytes: 0, count: 0 };
      f.bytes += i.size;
      f.count += 1;
      map.set(path, f);
    }
  }
  return [...map].map(([path, v]) => ({ path, ...v }));
};
mockWindows("main");
mockIPC(
  async (command, args) => {
    const p = args as Record<string, any>;
    switch (command) {
      case "work_visible":
        return;
      case "plugin:window|is_minimized":
        return false;
      case "work_preview": {
        const item = items.find((i) => i.id === p.id);
        if (!item || item.kind === "file")
          throw new Error("Fixture mode: no originals are opened.");
        return picture(item.id);
      }
      case "work_overview":
        return {
          total: items.length,
          bytes: items.reduce((s, i) => s + i.size, 0),
          candidates: items.filter((i) => i.decision === "dispose").length,
          candidate_bytes: items
            .filter((i) => i.decision === "dispose")
            .reduce((s, i) => s + i.size, 0),
          cameras: [...new Map(items.filter((i) => i.kind !== "file").map((i) => [i.device_model, i])).values()]
            .map((i) => ({ make: i.device_make ?? "", model: i.device_model ?? "", count: items.filter((x) => x.kind !== "file" && x.device_model === i.device_model).length }))
            .sort((a, b) => b.count - a.count),
          unread: 0,
          prints: items.filter((i) => i.print).length,
          cache_bytes: 38_400_000,
          sources: [{ id: 1, root: R, volume: "Memories (external SSD)" }],
          jobs: [
            {
              id: 1,
              kind: "inventory",
              root: R,
              status: "completed",
              current: items.length,
              errors: 0,
              detail: R,
            },
          ],
          folders: folders(),
        };
      case "get_stats": {
        const count = (d: string) => items.filter((i) => i.decision === d).length;
        const tags = new Map<string, { category: string; count: number }>();
        for (const i of items)
          for (const t of i.tags) {
            const v = tags.get(t.name) ?? { category: t.category, count: 0 };
            v.count++;
            tags.set(t.name, v);
          }
        return {
          total: items.length,
          unreviewed: count(""),
          keep: count("keep"),
          maybe: count("maybe"),
          dispose: count("dispose"),
          mismatches: 0,
          missing: 0,
          db_path: "fixture",
          years: [...new Set(items.flatMap((i) => i.year ?? []))]
            .map((year) => ({ year, count: items.filter((i) => i.year === year).length }))
            .sort((a, b) => b.year - a.year),
          devices: [],
          tags: [...tags]
            .map(([name, v]) => ({ name, ...v }))
            .sort((a, b) => b.count - a.count),
        };
      }
      case "work_browse": {
        const f = p.filter as Browse;
        const rows = items.filter(
          (i) =>
            (!f.print || i.print) &&
            (!f.screenshot || i.screenshot) &&
            (!f.folder || i.folder.startsWith(f.folder)) &&
            (f.kind === "all" || i.kind === f.kind) &&
            (f.decision === "all" || i.decision === f.decision) &&
            (!f.camera ||
              (f.camera === "-"
                ? i.kind !== "file" && !i.device_model
                : i.device_model === f.camera)) &&
            (!f.tag || i.tags.some((t) => t.name === f.tag)) &&
            (i.date_taken ?? "").startsWith(f.taken) &&
            f.q.toLowerCase().split(/\s+/).every((word) =>
              [i.path, i.device_make, i.device_model, ...i.tags.map((t) => t.name)].join(" ").toLowerCase().includes(word),
            ),
        );
        rows.sort(
          f.sort === "size"
            ? (a, b) => b.size - a.size
            : f.sort === "name"
              ? (a, b) => a.name.localeCompare(b.name)
              : (a, b) =>
                  (b.date_taken || "").localeCompare(a.date_taken || ""),
        );
        return {
          total: rows.length,
          items: rows.slice(f.offset, f.offset + 72),
        };
      }
      case "work_edit": {
        history.push(structuredClone(items));
        const e = p.edit as Edit;
        items = items.map((i) =>
          !e.ids.includes(i.id)
            ? i
            : {
                ...i,
                ...(e.decision !== undefined ? { decision: e.decision } : {}),
                ...(e.print !== undefined ? { print: e.print } : {}),
                ...(e.screenshot !== undefined
                  ? { screenshot: e.screenshot }
                  : {}),
                tags: e.tag
                  ? e.remove
                    ? i.tags.filter((t) => t.name !== e.tag)
                    : i.tags.some((t) => t.name === e.tag)
                      ? i.tags
                      : [
                          ...i.tags,
                          { name: e.tag, category: e.category || "tag" },
                        ]
                  : i.tags,
              },
        );
        return;
      }
      case "work_printers":
        return [{ name: "Brother_DCP_T530DW", preferred: true, borderless: true }];
      case "work_print": {
        await new Promise((r) => setTimeout(r, 500));
        const job = `Brother_DCP_T530DW-${++printed}`;
        const after = Math.max(Date.now(), ...queue.values()) + 2600;
        queue.set(job, after);
        return job;
      }
      case "work_print_queue":
        return [...queue].filter(([, t]) => t > Date.now()).map(([j]) => j);
      case "work_print_cancel":
        return queue.clear();
      case "work_photos": {
        if (p.op === "state") return { state: appleAsked ? "allowed" : "unasked" };
        if (p.op === "ask") {
          appleAsked = true;
          return { state: "allowed" };
        }
        const shots = items.filter((i) => i.kind !== "file" && !i.screenshot);
        const groups: [string, string, Item[]][] = [
          ["", "All photos", shots],
          ["f", "Favourites", shots.filter((i) => i.decision === "keep")],
          ["l", "Lisbon", shots.filter((i) => i.folder.includes("Lisbon"))],
          ["g", "Garden", shots.filter((i) => i.folder.includes("Garden"))],
        ];
        if (p.op === "albums") return { albums: groups.map(([id, name, g]) => ({ id, name, count: g.length })) };
        const g = groups.find(([id]) => id === p.album)![2];
        return { total: g.length, items: g.slice(p.offset, p.offset + 60).map((i) => ({ id: String(i.id), width: i.width, height: i.height, video: i.kind === "video", date: i.date_taken ?? "" })) };
      }
      case "work_photos_preview":
        return picture(Number(p.id));
      case "work_undo":
        if (!history.length) throw new Error("Nothing to undo");
        items = history.pop()!;
        return;
      case "work_duplicates": {
        const pair = (a: string, b: string, id: number) => {
          const rows = items.filter((i) => i.name === a || i.name === b);
          return {
            id,
            mode: "exact",
            label: a,
            size_bytes: rows[0]?.size ?? 0,
            created_at: "2026-12-01",
            items: rows,
          };
        };
        return [
          pair("IMG_2041.HEIC", "IMG_2041 copy.HEIC", 1),
          pair("DSCF8102.JPG", "DSCF8102 (1).JPG", 2),
        ];
      }
      case "work_plan": {
        const rows = items.filter((i) => p.ids.includes(i.id));
        if (
          p.operation === "trash" &&
          rows.some((i) => i.decision !== "dispose")
        )
          throw new Error("Mark the selected files as Delete candidates first");
        return {
          id: 1,
          operation: p.operation,
          bytes: rows.reduce((s, i) => s + i.size, 0),
          files: rows.map((i) => ({
            ...i,
            fingerprint: "fixture",
            paired: false,
          })),
        };
      }
      default:
        throw new Error(`Fixture mode does not execute ${command}`);
    }
  },
  { shouldMockEvents: true },
);
// Sample photos are served by the dev server; pass their addresses through untouched.
(
  window as unknown as {
    __TAURI_INTERNALS__: { convertFileSrc: (p: string) => string };
  }
).__TAURI_INTERNALS__.convertFileSrc = (path: string) => path;
