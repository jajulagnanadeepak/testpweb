# PWeb Failure Recovery Test

A tiny Vite + React frontend for testing PWeb Deployment build failure handling.

## Expected project settings

- Framework: Vite
- App folder: `.`
- Install command: `npm install`
- Valid build command: `npm run build`
- Output directory: `dist`

## Failure test

1. Import this repository into PWeb Deployment.
2. First confirm repository detection.
3. Temporarily set the build command to `npm run invalid-build`.
4. Deploy and confirm the deployment fails with a readable log.
5. Visit an already-working project (for example, `wishes`) and confirm it remains live.
6. Change the build command back to `npm run build`.
7. Deploy again and confirm the site becomes Ready.

Do not put secrets or tokens in this repository.
