# clay-and-cream

A Claude interface theme: warm cream paper and ink in light mode, a dark warm
slate in dark mode, with a clay-orange accent and muted olive, sky and ochre
colors for success, links and warnings. It sets the theme when a session
starts and is drawn by the Claude desktop and mobile apps (terminals and
editors don't draw themes).

## Install

At the prompt of a Claude Code terminal session:

```
/plugin install clay-and-cream --marketplace linvallewis-cell/ProspectflowSkills-ForApp
```

From a shell:

```bash
claude plugin install clay-and-cream --marketplace linvallewis-cell/ProspectflowSkills-ForApp
```

In the desktop app, where `/plugin` does not run: click + next to the prompt
box, then Plugins, Add marketplace with `linvallewis-cell/ProspectflowSkills-ForApp`,
then Add plugin.

Answer `y` to add the marketplace, then pick a scope. The repository is read
from its default branch, so the install works once this folder is merged there.

## Files

- `hooks/register.ts` – the palette and the `session.start` hook that sets it.
- `hooks/make-colors.js` – the design-system color helper; don't edit it.
