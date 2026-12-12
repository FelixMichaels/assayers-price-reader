# The Assayer's Price

A private reader for an early draft by M. L., shared with friends for feedback. It is a small Next.js app. Vercel builds it with no extra configuration: import the GitHub repository and leave the framework on auto-detect.

Chapter text lives in `content/chapters/`. Pages are rendered on the server. `proxy.ts` checks the passcode before a page is sent, so the chapter text is not in the response until the cookie is valid.

There is no analytics and no third-party tracker. Fonts are downloaded when the site is built and then served with the app.

## Set the passcode

The site stays closed until `READER_PASSCODE` is set. This repository does not contain a passcode. Do not commit one.

Friends type it once. A cookie then keeps them in. If you change the passcode, redeploy, and ask them to enter it again.

### On Vercel

1. Import this repository. The framework preset should be Next.js.
2. Before the first deploy, open the project, then **Settings**, then **Environment Variables**.
3. Add `READER_PASSCODE`. Use a phrase your friends can type. Enable it for **Production**. Enable it for **Preview** as well if you want preview URLs to open. Leave it unset on Preview if those URLs should stay closed.
4. Deploy. If you add or change the variable later, redeploy. A build that already finished does not pick up a new value on its own.

If the variable is missing, the site shows a setup note and does not let anyone in.

### Locally

```bash
npm install
```

Create `.env.local` in the project root:

```
READER_PASSCODE=your-shared-phrase
```

`.env.local` is gitignored.

```bash
npm run dev
```

Open http://localhost:3000.

`npm run build` then `npm start` serves a production build on port 3000.

## Add a chapter

1. Add a Markdown file in `content/chapters/`.
2. Start the filename with the chapter number, zero-padded, so the files sort in reading order. Example: `11-the-tide.md`.
3. Start the file with a heading on the first line:

   ```markdown
   # Chapter 11: The Tide
   ```

4. Write the chapter in Markdown. Blank lines separate paragraphs. A line that is only `---` becomes a scene break. `*italics*` and `**bold**` work.
5. Commit and push. Vercel rebuilds the site.

The contents list, previous and next links, and the note after the last chapter all come from these files. The note after the last chapter asks friends to text their answers to M. L. It does not store anything.

The home page remembers the last chapter, and how far into it the reader got, in the browser (`localStorage`). **Continue reading** returns to that place. The **Aa** control in the header sets the text size and a light, sepia or dark page, and the browser remembers the choice. Until someone picks, the page follows the phone or computer's light or dark setting.

The cover art on the home page is inline SVG and CSS in `components/cover.tsx`. Its fog and falling silt stop moving when the device asks for reduced motion.

## Privacy

Every page sends `noindex, nofollow`. `robots.txt` disallows the whole site. Responses also send an `X-Robots-Tag` header. Do not put a passcode in a commit, a pull request, or this file.
