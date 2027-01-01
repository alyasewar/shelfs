# Shelf Local

A private macOS file manager for photo drives: see what's on them, decide what stays, and print the good ones. Files are reviewed in place and never imported.

![Drives: recent files, how each folder fills the drive, and folders with their photos peeking out](docs/drives.jpg)
![Board: drag files between Unreviewed, Keep, Maybe and Delete](docs/board.jpg)
![Search: typing three letters offers a folder and a tag, with matching photos underneath](docs/search.jpg)
![One photo open beside the wall, with its camera, date, size and tags](docs/wall.jpg)
![Print tray: photos on 4 by 6 paper being fed into a printer and coming out the front](docs/print.jpg)

## Using it

1. Choose **Add a folder**. Start with a small folder on the drive. Shelf reads names, types and sizes and makes small previews. Originals are not imported, moved or rewritten.
2. **Drives** shows each drive, how its folders fill it, and how many files in each still need a decision. Open a folder to go inside; the path at the top takes you back.
3. **All files**, or any folder, has three layouts. **Wall** groups photos by month. **List** has columns for decision, tags, folder, size and date. **Board** has a column per decision, and you drag files between them. Filter by type, decision or tag. Click a file for a closer look.
   **Search** opens with ⌘K or /. Type part of a name, folder, tag, camera or month and it offers each as a filter, with matching photos below.
4. **Triage** shows unreviewed files one card at a time. Swipe or use the keys: → Keep, ← Delete later, ↑ Maybe, P Print, S skip, Cmd-Z undo. A decision only marks the catalog.
5. **Free up space** shows catalog size, what is marked for deletion, the largest folders and the biggest files. It can also find exact duplicates. Duplicate groups never pick a file to delete for you.
6. **Taken with** in the sidebar lists every phone and camera that took your photos. Pick one to see only its photos and videos, or type its name in search.
7. **Print tray** collects images marked Print and prints them on 4 × 6 inch borderless paper. Drag a photo to choose what stays in the picture, or show all of it with a white edge.
8. **Apple Photos** shows your Photos albums after you give permission. Choose photos and copy their originals into a folder, where you can sort, tag and print them. Shelf only reads from the Photos library.
9. **Review Trash batch** lists every affected path, the total size, media companions and any Keep/Print flags. Confirming moves exactly those files to the macOS Trash. Shelf never empties the Trash.

## How it was made

| Problem | Technique |
| --- | --- |
| Finding exact copies without reading a whole drive | A funnel: group by size, then by an FNV-1a hash of a few samples, and compare full bytes only for what is left. No file is called a copy because of its hash alone. |
| Never losing a file | Operations are written down before they start and copied under a hidden name first, so an interrupted copy can be cleaned up or resumed. |
| Staying quick with thousands of photos | One preview queue, made only for tiles on screen, with the oldest previews dropped first. |
| Search that explains itself | Every word must match a name, folder, tag, camera or date. Suggestions are the filters that would match, with their counts. |
| Knowing the camera | Read from each file's own header, not guessed from its name. |

Built with Rust and SQLite for the catalog, Swift for reading photos and React for the screens, joined by [Tauri](https://tauri.app).

## Development

Requires macOS, Xcode Command Line Tools (Swift compiler), Node/npm, and a Rust toolchain.

```sh
npm install
npm run tauri:dev
npm run tauri:build
```

`npm run dev` with `http://127.0.0.1:1420/?demo` enables synthetic UI fixtures in development only. It shows a made-up drive filled with [real, freely licensed photos](src/samples/README.md).
