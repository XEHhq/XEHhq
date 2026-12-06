# Workspace rules

## Code style
- Components that use React Hooks (`useEffect`, `useRef`, etc.) must carry
  the `"use client"` directive at the top (src/components/hero-model.tsx).

## Commit conventions
- Conventional Commits subjects (feat, fix, ci, docs, chore), imperative
  mood, 72 characters or fewer, no trailing period.
- Every commit body includes Why, Changes, Decisions, Gotchas, Verified,
  Status, Next, and Refs sections per context-rich-commits.

## Branch and push
- Work happens on `dev`; `prod` is the release branch and is only pushed
  to when explicitly authorized.
- Push every change to both GitLab (origin, https://gitlab.com/xehhq/xehhq.git)
  and GitHub (https://github.com/XEHhq/xehhq.git) so both remotes stay in sync.
- GitHub remote: `github` (https://github.com/XEHhq/xehhq.git) as user `bitzzzdev` (bitzzzdev@gmail.com)
- GitLab remote: `origin` (https://gitlab.com/xehhq/xehhq.git) as user `bitzzdev` (bitzzdev@gmail.com)

## Project links
- XEH GitHub: https://github.com/XEHhq
- Bug reports: contact.xeh+bugs@gmail.com
- Partnerships: contact.xeh+partnerships@gmail.com

## Build
- `npm run build` runs `prebuild` -> `node scripts/fetch-xehkit.mjs` to
  shallow-clone XEHkit at the pinned tag into `.vendor/xehkit` (gitignored).
- CI must fetch vendored XEHkit sources before typechecking/build.
- Every push to `dev` runs GitHub Actions CI (typecheck + build). A broken
  dev deployment must be fixed before anything is merged or promoted.

## CI / CD
- CI runs on every push to `dev` and on PRs against `dev` (`.github/workflows/ci.yml`).
- Do not merge or promote while CI is red; fix the root cause and re-push
  the repaired commit.
