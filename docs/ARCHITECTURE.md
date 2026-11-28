# Architecture

Git Dojo is a static site: plain HTML, CSS and JavaScript. There is **no build step and no dependencies**. Open `index.html` in a browser (or serve the folder) and it runs.

## How the code is loaded

Every file in `js/` is a classic `<script>` tag in `index.html`. They all share one global scope, so a function or constant declared in one file can be used by any file that runs later. Two consequences:

1. **Order in `index.html` matters.** The order is: `core` → registries → `git/lib` → `git/commands` → `git/dispatch` → `shell` → `drills` → `data` → `ui` and `assessment` → `main.js`. Anything that runs at load time (not just inside a function) must only use things declared in files above it.
2. **When you add a file, add its `<script>` tag** in the matching group.

`main.js` always loads last. It starts the app (loads the first drill, paints the chrome, attaches dialog behaviour).

## Folder map

```
index.html          markup + the list of CSS and script files
css/                one file per area of the screen (order matters: later overrides earlier)
js/
  core/             the simulated repository and its basic rules
    state.js          S (the whole fake repo), commit-graph primitives
    repo.js           resolve refs, 3-way merge, status, checkout of a commit
    gitignore.js      .gitignore engine
    paths.js          virtual file system paths
    helpers.js        $ (querySelector), esc (HTML escape), palette
  git/
    registry.js       registerGitCommand() / GIT_COMMANDS
    dispatch.js       git(): shared pre-checks, then calls the command handler
    commands/         one file per group of git subcommands (add, commit, merge, ...)
    lib/              logic that commands share (diff, blame, rebase engine, plumbing...)
  shell/
    registry.js       registerShellCommand() / SHELL_COMMANDS
    dispatch.js       exec(): parses a typed line, calls the shell command
    commands/         ls, cat, echo, hub, help ...
  drills/             the exercises (see "Add a drill")
  data/
    theory/           one file per theory topic, plus index.js (the ordered list)
    drill-topics.js   which theory topic each drill points to
  ui/                 terminal, graph, inspector, theory dialog, sidebar chrome, dialogs
  assessment/         the final assessment (challenges, scoring, results)
  main.js             start-up
```

## What happens when you press Enter

```
ui/terminal.js  run(line)          optional "predict the result" question first
                doRun(line)        prints the prompt line, calls exec(), prints the result
shell/dispatch.js  exec(line)      splits the line into words
   └─ "git ..."  → git/dispatch.js git(args)
                     shared checks (alias, init, rebase in progress...)
                     └─ GIT_COMMANDS[sub](a, args, h, sub)   ← git/commands/*.js
   └─ other      → SHELL_COMMANDS[name](a, line, c)          ← shell/commands/*.js
back in doRun: check if the drill is solved (chk), redraw graph and inspector (draw)
```

A command handler **returns the text to print** (or `''` for no output). It reads and changes the global `S`.

Handler arguments for git commands:

| name   | meaning |
| ------ | ------- |
| `a`    | all words after `git`, including flags (`['commit', '-m', 'msg']`) |
| `args` | the words without flags, after the subcommand, with pathspecs expanded |
| `h`    | id of the commit HEAD points to (or `null` before the first commit) |
| `sub`  | the subcommand name (useful when one handler serves several names) |

Shell handlers receive `(a, line, c)`: the words, the original line, and the command name.

## The state object `S`

`S` is replaced by `fresh()` whenever a drill loads. Main fields:

| field | holds |
| ----- | ----- |
| `S.work` | working-tree files: `{ 'a.txt': 'content' }` |
| `S.index` | the staging area, same shape |
| `S.commits` | `{ id: { id, parents, tree, msg, ... } }` |
| `S.br`, `S.tags` | branch and tag names → commit id |
| `S.head` | `{ ref: 'main', id: null }`; `ref` is `null` when HEAD is detached |
| `S.remote.refs`, `S.rrefs` | the pretend remote and your remote-tracking refs |
| `S.rl` | the reflog |
| `S.merging`, `S.reb`, `S.ap`, `S.stash`, `S.bis` | in-progress merge, rebase, `add -p`, stashes, bisect |
| `S.cwd`, `S.root`, `S.ext` | current folder, repository root, files outside the repo |

## Recipes

### Add a git command

1. Pick a file in `js/git/commands/` (or create one) and register the handler:

   ```js
   registerGitCommand('whoami', (a, args, h, sub) => {
     return (S.cfg || {})['user.name'] || 'you';
   });
   ```

   Use an array to register several names for one handler: `registerGitCommand(['checkout', 'switch'], ...)`.
2. If you created a new file, add a `<script>` tag for it in `index.html`, inside the `git/commands` group.
3. Put logic that several commands share in `js/git/lib/` rather than in the handler.
4. Add the command to the text in `js/shell/commands/help.js` and to the coverage topic in `js/data/theory/simulator-coverage.js`.

Aliases (`git config alias.x ...`) never override a registered command, so nothing else needs updating.

### Add a shell command

Same idea, in `js/shell/commands/`:

```js
registerShellCommand('date', (a, line, c) => 'Sat Nov 28 2026');
```

### Add a drill

A drill is an object in one of the files in `js/drills/`:

```js
{
  t: 'Title',
  d: 'Description shown above the terminal (HTML allowed).',
  setup: [...B4(), 'git switch -c feature'],   // commands run before the drill starts
  h: 'Hint text',
  ck: () => S.head.ref === 'feature',           // returns true when the drill is solved
  r: 1                                          // optional: marks it as a "Rescue" drill
}
```

Helpers in `js/drills/helpers.js` (`mkc`, `B4`, `FB`, `RB`) build common starting histories.

**Important: drills are referred to by position.** Three places use the index of a drill in the final list `E`:

- the sidebar buttons in `index.html` (`nav(2)`, `nav(10)`, ...),
- the track highlighting in `js/ui/chrome.js` (`ex >= 58 ? 'u' : ...`),
- `js/data/drill-topics.js` (one entry per drill, in order).

So the safest way to add drills is to **append them at the end**: add a new file `js/drills/08-xyz.js`, add it to the end of the list in `js/drills/index.js`, append one entry per drill to `TM`, and add a sidebar button with `nav(<first new index>)`. Inserting drills in the middle shifts everything after them, and you would have to update all three places.

### Add a theory topic

1. Create `js/data/theory/my-topic.js`:

   ```js
   const THEORY_MY_TOPIC = [
     'My topic',
     `<h3>Heading</h3>
   <p>Body text with <code>git example</code>.</p>`,
   ];
   ```
2. Add its `<script>` tag before `js/data/theory/index.js`, and add `THEORY_MY_TOPIC` to the list in that file. Add it at the end of the list so existing topic numbers do not shift.
3. Point drills at it by changing numbers in `js/data/drill-topics.js`.

### Add a final-assessment challenge

Add an object to `ASC` in `js/assessment/tasks.js`, following the existing entries (`id`, difficulty `d`, skills `sk`, `par` for the efficiency score, and the build/evaluate functions).

## Testing changes

There is no test suite yet. After a change, open `index.html` and:

- run the new command in the Sandbox (drill 0) and check the graph and inspector update,
- play through the drills you touched,
- open the browser console and confirm there are no errors.
