# Publish Config (Feature Flags)
This repository includes a simple feature-flag system to control which components should be published or included in downstream build steps.

Files:
- `publish-config.json` — lists all components and a boolean flag for whether to include them (true/false).
- `scripts/generate-publish-config.cjs` — regenerates `publish-config.json` from existing `src/components` folders.
- `scripts/validate-publish.cjs` — prints which components are enabled/disabled.

Usage:
- Regenerate config: `pnpm -C packages/ui run generate-publish-config`
- Validate config: `pnpm -C packages/ui run validate-publish`

Next steps:
- Optionally incorporate `publish-config.json` into the build/publish pipeline to remove unselected components from the published bundle or to generate a minimal `index.ts` containing only enabled re-exports.
