# Contributing

Thank you for considering contributing to HelpdeskOS!

## Code of Conduct

This project adheres to the [Contributor Covenant](CODE_OF_CONDUCT.md). By participating, you are expected to uphold it.

## How to Contribute

1. **Fork** the repo and create your branch from `main`.
2. **Make your changes** — please follow the existing code style and conventions.
3. **Ensure the build passes:**
   ```bash
   npm run build
   npm run lint
   npm test
   ```
4. **Commit** with a clear, descriptive message (see style below).
5. **Open a pull request** against `main`.

## Commit Style

Use conventional commits:

- `feat:` — new feature
- `fix:` — bug fix
- `refactor:` — code change that neither fixes a bug nor adds a feature
- `style:` — formatting, missing semicolons, etc. (no logic change)
- `docs:` — documentation only
- `test:` — adding or updating tests
- `chore:` — build, CI, dependencies, etc.

Example: `feat: add dark mode toggle`

## Pull Request Checklist

- [ ] Code compiles (`npm run build`)
- [ ] Linter passes (`npm run lint`)
- [ ] Tests pass (`npm test`)
- [ ] New tests added for new functionality
- [ ] PR description explains the what/why

## Development Setup

See [README.md](README.md#getting-started).

## Questions?

Open a [discussion](https://github.com/xjmaine/helpdeskos-frontend/discussions) or an issue.
