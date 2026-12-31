# Working steps

How we work on this game. One task per branch, small commits, push often.

## Start a task

```
gitgud new lkg-<number> Last-Knight-Game --title "what you are doing"
gitgud go lkg-<number>
```

The code is then in `Work\lkg-<number>\Last-Knight-Game`.

## Run it

```
npm ci        # first time in a new task folder
npm run dev   # http://localhost:3000
```

## Each change

1. Pick one item from [ROADMAP.md](ROADMAP.md).
2. Change it and play it in the browser.
3. Check: `npm test`, `npm run build` and `npm run lint` (no errors).
4. Commit: `gitgud save -m "what changed" <files>`
5. Push: `gitgud push`
6. Tick the item in the roadmap.

## Finish

```
gitgud pr            # open a pull request into main
gitgud done lkg-<number>
```

Commit messages say what changed for the player or the code. No AI attribution.
