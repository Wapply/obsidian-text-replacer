<h1 align="center">Text Replacer</h1>
<p align="center">
  Replace text between custom start and end delimiters across an Obsidian note with one click.
</p>

<p align="center">
  <img src="./assets/demo.gif" alt="Text Replacer demo" width="760" />
</p>

## Features

- **Multiple rules**: Define as many start/end delimiter pairs and replacement texts as you need.
- **Keep or strip delimiters**: Choose per rule whether to preserve the surrounding delimiters or replace them completely.
- **Safe literal matching**: Special regex characters in delimiters (like `[[`, `(`, `*`, `<!--`) are automatically escaped.
- **Instant feedback**: Shows a notice with the number of matches replaced and leaves the note untouched when nothing matches.

## Usage

1. Open **Settings → Text Replacer** and add one or more replacement rules.
2. Open any Markdown note.
3. Click the **Replace text between delimiters** icon in the ribbon, or run **Text Replacer: Replace text between delimiters** from the Command Palette.

## Settings

Each rule supports:

- **Start delimiter**: Text marking the beginning of the region to replace.
- **End delimiter**: Text marking the end of the region to replace.
- **Replacement text**: New text inserted in place of the matched content (supports multi-line text).
- **Keep delimiters**: Toggle whether the start and end delimiters remain around the replacement text.

## Support

If you find this plugin useful and would like to support its development:

- Ko-fi: https://ko-fi.com/wapply

<a href="https://ko-fi.com/wapply" target="_blank"><img height="36" style="border:0px;height:36px;" src="https://storage.ko-fi.com/cdn/kofi2.png?v=3" border="0" alt="Buy Me a Coffee at ko-fi.com" /></a>
