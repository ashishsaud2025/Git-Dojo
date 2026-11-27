# Git Dojo

**Learn Git by doing.** Git Dojo is a browser-based Git trainer. You type real Git commands into a simulated terminal, watch the commit graph and file states change live, and clear drills to rank up from *Initiate* to *Sensei*.

No install, no backend, no account. The whole app is a single HTML file.

**Live demo:** `https://<your-username>.github.io/<your-repo>/`

<!-- Add a screenshot or GIF here, e.g. ![Git Dojo screenshot](docs/screenshot.png) -->

## Features

- **Simulated Git terminal.** Run commands like `git commit`, `git rebase -i`, `git stash` or `git bisect` against an in-browser repository. Nothing touches your real files.
- **Live visuals.** A commit graph and an inspector (working tree, index, HEAD) update after every command, so you can see which "tree" each command affects.
- **60 guided drills** across seven curriculum tracks:
  - Branching Drills
  - Commit Graph
  - Merge Conflicts
  - Interactive Rebase
  - Investigating History
  - Precision Tools
  - Under the Hood
- **Hints and theory.** Every drill has a Hint button and a Theory panel with short explanations, command tables and a "Common mistakes" list.
- **Dojo Rank.** Progress is tracked as you clear drills, moving through Initiate, Apprentice, Ronin, Samurai and Sensei.
- **Final assessment.** A timed-free practical challenge (three tasks, no hints) in Beginner, Intermediate, Advanced or Mixed mode. Your final repository state is scored out of 100:

  | Category   | Points |
  | ---------- | ------ |
  | Objective  | 60     |
  | History    | 15     |
  | Safety     | 15     |
  | Efficiency | 10     |

  Reports of your last 10 attempts are kept so you can review them.
- **Sandbox mode.** Experiment freely with no drill attached.
- **Tab completion** for file, branch and tag names in the terminal, and `Ctrl+L` to clear the output.
- **Responsive and accessible.** Works on mobile with a collapsible sidebar, supports keyboard navigation and focus trapping in dialogs, and respects `prefers-reduced-motion`.

## Run it locally

Just open the file in a browser:

```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
open index.html        # macOS; on Linux use xdg-open, on Windows use start
```

Or serve it with any static server:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## What the simulator supports

The simulator covers the everyday and advanced Git workflow, including:

- **Basics:** `init`, `add`, `rm`, `mv`, `commit` (`-m`, `-a`, `--amend`, `--fixup`), `status`, `diff`, `restore`, `clean`, `config` (with aliases), `clone`
- **Branching and merging:** `branch`, `checkout`/`switch`, `merge` (including `--squash` and conflict resolution), `cherry-pick`, `tag`
- **Rewriting history:** `rebase` (including `-i`, `--onto`, `--autosquash`), `reset`, `revert`, `reflog`
- **Inspecting:** `log` (with `--oneline`, `--graph`, `--all`, `-p`, `--stat`, `--author`, `--grep`, `-S`, ranges, file paths), `show`, `blame`, `bisect`
- **Stashing:** `stash` (`push`, `list`, `show`, `apply`, `pop`, `drop`, `clear`)
- **Remotes:** `remote add`, `fetch`, `pull`, `push` (including `--force-with-lease`) against one simulated remote
- **Ignore rules:** `.gitignore` patterns, `check-ignore -v`, `status --ignored`
- **Plumbing:** `ls-files`, `ls-tree`, `cat-file`, `rev-parse`, `hash-object`, plus reading `.git` contents

### Known limitations

- There is a single pretend remote. `git clone` copies a small demo project, and `hub commit "msg"` simulates a teammate pushing to `origin/main`.
- `bisect run` and `bisect skip` are not simulated. You test each commit by hand.
- Hooks, worktrees, submodules and sparse checkout are not simulated.
- Conflicting cherry-picks, reverts and rebases abort instead of pausing. Merge conflicts work fully.
- Dates are not simulated, so there is no `--since`.
- Hashes are shortened to 7 characters.

The in-app **Simulator coverage** theory page has the full, current list.

## Tech notes

- Single self-contained HTML file with inline CSS and JavaScript. No frameworks, no build step, no dependencies to install.
- Progress (cleared drills, assessment history, any unfinished assessment) is saved in your browser's `localStorage`. Clearing site data resets it.
- Fonts (Geist, Inter, JetBrains Mono) and icons (Material Symbols) load from Google Fonts. If they are unavailable, the app falls back to system fonts and hides the icons, and everything still works.
- Theming is controlled by the CSS variables at the top of the file's stylesheet.

## Project structure

```
.
├── index.html    # the entire app
└── README.md
```

## Contributing

Issues and pull requests are welcome. Good starting points: new drills, clearer hints, more simulated commands, or fixes where the simulator behaves differently from real Git.

## License

Add a license of your choice (for example MIT) by creating a `LICENSE` file, and update this section to match.
