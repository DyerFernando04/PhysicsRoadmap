# Deployment (release candidate)

1. Run `npm install` and commit `package-lock.json`. Run `npm run check` before pushing. GitHub Actions performs the same checks using Node 24 and `npm ci` on main and pull requests.
2. The deployment workflow is manual (`workflow_dispatch`) and runs only from `main`. It does not publish on push. When ready to publish, go to repository Settings → Pages → Build and deployment → Source → GitHub Actions.
3. In Actions, select **Deploy Physics Roadmap to GitHub Pages**, click Run workflow, and choose `main`. The workflow runs the quality checks, uploads `dist/`, and deploys it. The anticipated URL is `https://dyerfernando04.github.io/PhysicsRoadmap/`. `base: './'` and HashRouter support project subpaths and reloads.
4. The site has a different browser origin than `http://localhost:5173`. Export your progress locally, then restore it on the public website from Settings. Do not commit backups or share them publicly. Each browser stores its own records; there is no synchronization.
5. If a personal access token rejects the workflow files, GitHub requires workflow permission for a classic token, or Contents: Read and write and Workflows: Read and write for a fine-grained token scoped to this repository. Use only required repository permissions, and never paste your token into source files or chat.

Official documentation: https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages and https://v6.vite.dev/guide/static-deploy .

See [release checklist](RELEASE-CHECKLIST.md). Keep deployment manual until the maintainer approves public availability.
