# mosakowski.dev

Static site built with [Astro](https://astro.build).

```sh
npm install
npm run dev     # local preview
npm run build   # output in dist/
```

Each entry is a folder in `src/content/<section>/` holding an `index.md` and its images.
PDFs and videos go in `public/<section>/<entry>/`.
The home page timeline is defined in `src/components/Trace.astro`.
