# Tufte Markdown

A Pi Roam plugin. It draws Markdown in the style of Edward Tufte's handouts, as the Tufte option of Conductor does.

![A Markdown document in the Tufte style: an italic centred section heading over a short rule, justified text, a quotation, lists, a table without boxes, and a code block in Pi Roam's own look](docs/specimen.png)

- Text is set in ET Book, a little larger than the interface.
- The title is centred. A section heading is italic and centred, over a short rule.
- Paragraphs are justified where the lines are long enough.
- A table has no boxes: one rule under its head, a faint one under each row.
- A link has the colour of the text and a quiet line under it.
- Code blocks, diagrams and formulas keep Pi Roam's own look.

It works with any theme: the colours are Pi Roam's.

## Where it applies

Your name in the title bar, then **Preferences**, under **Tufte Markdown**. Both are on at first, and they are yours
on every device.

| Setting | What it changes |
| --- | --- |
| In conversations | An agent's answers. Your own messages stay as they are. |
| In documents | Markdown documents, which also get a narrower page. |

## Install

You need Pi Roam 1.12 or newer.

```sh
pi-roam plugin install <this repository's address>
```

## Change it

The style is one file, `tufte.css`. The sizes are the `--tufte-size` values in it.

## Credit

- [Tufte CSS](https://edwardtufte.github.io/tufte-css/) by Dave Liepmann (MIT licence): the style's source.
- The ET Book typeface by Dmitry Krasny, Bonnie Scranton and Edward Tufte (MIT licence, `fonts/LICENSE-et-book.txt`).
- The centred headings and the rule under a section follow Conductor's Tufte option, as
  [Superset's Markdown view](https://github.com/superset-sh/superset/pull/523) (MIT licence) reproduced it.
