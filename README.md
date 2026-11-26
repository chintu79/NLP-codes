# NLP Practicals — VS Code Code Viewer

A zero-dependency, VS Code Dark+ themed static website for browsing and copying the Python practicals in [`codes/`](./codes).

## Features

- **VS Code Dark+ UI**: Activity bar, collapsible Explorer sidebar, multi-tab editor, breadcrumbs, syntax-highlighted Python viewer, and status bar.
- **Zero-friction copying**:
  - Click **Copy Code** in the editor header (or press `C` / `Ctrl+Shift+C`).
  - Hover any file in the Explorer sidebar and click **Copy** without even opening it.
  - Download any file directly as `.py`.
- **Millisecond access**:
  - All 9 practicals are bundled statically in `app.js`—zero network fetches when switching files.
  - Press `1`–`9` to jump directly to Practical 1–9.
  - Press `Ctrl+P` / `Cmd+P` or `/` to open **Quick Open** and search by number, filename, topic, or code content.
  - Press `Ctrl+B` / `Cmd+B` to toggle the sidebar, `Alt+Z` to toggle word wrap.
  - Press ``Ctrl+` `` or click **Terminal** in the bottom status bar to open the Windows PowerShell terminal (`F5` / **Run** executes any practical in `< 1 ms`).
  - Press `F11` or click **Full Screen** in the bottom status bar for instant full-screen mode.
  - URL hash syncing (`#Practical_8_NER_Build_and_Evaluate_SpaCy.py`) for direct links.

## Local Preview

Open `index.html` directly in a browser, or serve the folder locally:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Deploy on Vercel

Because this is a pure static site with no build step, Vercel can deploy it directly from the project root.

### Option 1: Vercel CLI (Fastest)

1. Install the Vercel CLI (if not already installed):

   ```bash
   npm i -g vercel
   ```

2. From the project root (`/path/to/NLP`), run:

   ```bash
   vercel
   ```

   When prompted:
   - **Set up and deploy?** `Y`
   - **Which scope?** Select your account
   - **Link to existing project?** `N`
   - **What's your project's name?** e.g. `nlp-practicals`
   - **In which directory is your code located?** `./`
   - **Want to modify these settings?** `N` (Framework Preset: `Other`, no build command needed)

3. Deploy to production:

   ```bash
   vercel --prod
   ```

### Option 2: GitHub + Vercel Dashboard

1. Push this repository (`index.html`, `styles.css`, `app.js`, `vercel.json`, `README.md`, and `codes/`) to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import your repository.
3. Keep the default settings:
   - **Framework Preset**: `Other`
   - **Build Command**: *(leave empty)*
   - **Output Directory**: *(leave empty / `.`)*
4. Click **Deploy**. Your site will be live in seconds.

## Project Structure

```text
.
├── index.html      # Workbench shell & Quick Open dialog
├── styles.css      # VS Code Dark+ theme & responsive layout
├── app.js          # Embedded practicals, Python syntax highlighter & shortcuts
├── vercel.json     # Vercel static configuration
├── README.md       # Local & Vercel deployment guide
└── codes/          # Original Python practical files (1–9)
```
