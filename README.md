# 🎬 Ikram's Studio

My portfolio, built as a movie theater instead of a website.

**Live:** https://ikramarshad.github.io/portfolio/ (the main address https://ikramarshad.github.io/ opens it too)

- **The entrance:** tear the ticket to get in. There's no navbar.
- **Now showing:** scroll to roll a film strip of my projects, big ones first: Starden, Video Editor, Linux Doctor, codeshield and Code Tree Explorer, then my apps and browser extensions. Click a poster to watch its trailer.
- **Behind the scenes:** my stick-figure films.
- **End credits:** skills, tools, how to say hi, links to the app pages and [GitHub Sponsors](https://github.com/sponsors/ikramarshad). Stay for the post-credits scene.

There's a **Calm mode** button in the corner that turns the motion off. It also switches on by itself if your system asks for reduced motion.

## Run it locally

It's plain HTML, CSS and JavaScript with no build step.

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## Add a new film

1. Add a poster `<li>` to the strip in `index.html`, with a `data-trailer` key and a `data-quip` line for the stick figure.
2. Add a poster color class in `css/style.css`.
3. Add a matching entry to `TRAILERS` in `js/main.js`: a title, links, and a short list of timed steps.

## License

MIT © 2026 Ikram Arshad (Schatz). See [LICENSE](LICENSE).
