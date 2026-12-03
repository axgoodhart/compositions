# Local site archive

The retired site lives in `alexgoodhart/public` inside this folder. Its original folders keep the pages close to the media and scripts they use.

## Open the archive

From the `composition-browser` folder, run this command and open the [local homepage](http://127.0.0.1:8000/).

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory archive/alexgoodhart/public
```

## Find a project

| Collection | Open locally | Files in the archive |
| --- | --- | --- |
| Former site pages | [Home](http://127.0.0.1:8000/) · [About](http://127.0.0.1:8000/about.html) · [Projects](http://127.0.0.1:8000/project.html) · [Lessons](http://127.0.0.1:8000/lessons.html) · [Contact](http://127.0.0.1:8000/contact.html) | `alexgoodhart/public/` |
| Music players | [Listen](http://127.0.0.1:8000/listen.html) · [Player](http://127.0.0.1:8000/player.html) · [Composer Listen](http://127.0.0.1:8000/composerlisten.html) | `alexgoodhart/public/player/` holds the old catalog, audio, and covers |
| Scores | [Pirouette](http://127.0.0.1:8000/pirouette/PIROUETTE.html) · [PlayScore](http://127.0.0.1:8000/playscore.html) | `alexgoodhart/public/pirouette/` and `alexgoodhart/public/pdf/` |
| Roommates | [Roommates](http://127.0.0.1:8000/roommates/) | `alexgoodhart/public/roommates/` |
| Ideas and experiments | [Ideas](http://127.0.0.1:8000/ideas.html) · [Interactive](http://127.0.0.1:8000/ideas-interactive.html) · [Poetry](http://127.0.0.1:8000/ideas-poetry.html) · [Morph Gallery](http://127.0.0.1:8000/fullscreen.html) · [Liquid](http://127.0.0.1:8000/liquid.html) · [Spiral](http://127.0.0.1:8000/spiralpics.html) | `alexgoodhart/public/`, with earlier versions in `alexgoodhart/public/Unused/` |

The archive has its own private Git repository. On another computer, clone it into `archive/alexgoodhart` from the gallery folder.

```sh
git clone https://github.com/axgoodhart/alexgoodhart.git archive/alexgoodhart
```
