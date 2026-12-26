# 📰 The Ikram Times

My portfolio, printed as a newspaper front page.

**Live:** https://ikramarshad.github.io/portfolio/ (the main address https://ikramarshad.github.io/ opens it too)

- **Front page:** the big three. Starden is the lead story, with Video Editor and Linux Doctor beside it.
- **Tools:** codeshield and Code Tree Explorer, free Agent Skills.
- **Apps:** Apna Khata, Nearby Nest and Frame Pro.
- **Classifieds:** the small browser extensions (Site Guard, Click Guard, API Call Logger).
- **Arts, notice and letters:** my stick-figure films, [GitHub Sponsors](https://github.com/sponsors/ikramarshad), and how to say hi.

On phones the main address opens the **Stories** edition at [/portfolio/stories/](https://ikramarshad.github.io/portfolio/stories/) (a profile with story bubbles); computers get the newspaper. `?paper` keeps the newspaper on a phone.

The paper has a breaking-news ticker under the section bar. It has a **day edition** (light) and a **night edition** (dark). It follows your device at first; the button in the top strap switches it and remembers your choice.

The earlier movie-theater version is still printed at [/portfolio/cinema/](https://ikramarshad.github.io/portfolio/cinema/).

## Run it locally

It's plain HTML, CSS and JavaScript with no build step.

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## Add a story

Add an `<article>` to the right section in `index.html` (front page, Tools, Apps or the Classifieds list). Styles are in `css/news.css`; the theme switch and date are in `js/news.js`. After changing the CSS or JS, bump the `?v=` in their links so visitors get the new files.

## License

MIT © 2026 Ikram Arshad (Schatz). See [LICENSE](LICENSE).
