# PlayEDU Games

Built games and CC0 assets for [PlayEDU](https://playedu.page), a classroom review platform. The site can load them from here through jsDelivr, always pinned to a commit or tag.

## Games

| Game | Version | Players |
| :--- | :--- | :--- |
| **Racing**: ten twisty maps, answer by driving through the right gate | 6.5.0 | up to 8 |
| **Obstacle Race**: eight party rounds with doors, pads, bridges and tiles as answers | 3.5.0 | up to 8 |
| **Tag**: five kinds of tag on four maps, with answer pads for power-ups | 2.4.1 | up to 8 |
| **Water Fight**: first person, two teams, four water guns, with questions in a safe bubble | 2.3.0 | up to 8 |
| **Fakers**: a museum mystery for the whole class, started by the teacher from PlayEDU | 2.1.0 | whole class |
| **Save the Cake**: a tower defense for the whole class, started by the teacher from PlayEDU | 1.1.0 | whole class |
| **Lantern Bay**: a calm fishing night for the whole class, started by the teacher from PlayEDU | 1.1.0 | whole class |
| **Bloom Battle**: teams grow gardens over one flying island, started by the teacher from PlayEDU | 1.1.0 | whole class |

Bots fill empty seats. `catalog.json` lists what students can pick. The other folders in `games/` are unfinished and not in the catalog.

## Layout

```
catalog.json          what the site offers
games/<id>/           index.html, game.js, thumb.png
assets/               models and textures, shared by all games
ASSETS_LICENSES.md    origin and license of every asset
```

Game scripts load assets from `../../assets/`, so serve this repository from its root:

```bash
npx serve .
```

Then open `/games/racing/`. Alone, a game asks its built-in practice questions. In a class it only shows the teacher's.

## Rules for every game

- Runs in an iframe with `sandbox="allow-scripts allow-pointer-lock"`, without access to the site around it.
- Never knows the right answer before the student has answered. The server gives every point.
- No chat, ads or tracking.
- Every asset is CC0 and listed in [ASSETS_LICENSES.md](ASSETS_LICENSES.md).

The files here are generated from the private PlayEDU repository. Changes made by hand are overwritten by the next build.
