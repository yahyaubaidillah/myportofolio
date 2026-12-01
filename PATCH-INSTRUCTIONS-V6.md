# Apply Portfolio V6 Patch

This patch adds the CAPEX QC RAB reconciliation panel and two sanitized evidence images to the QE Relokasi Capex project detail.

## Files included

- `src/App.jsx`
- `src/data/portfolioData.js`
- `public/projects/qe-relokasi-capex/README-PORTFOLIO.md`
- `public/projects/qe-relokasi-capex/08-aiss-capex-closed-summary.png`
- `public/projects/qe-relokasi-capex/09-rab-usulan-final-reconciliation.png`
- `V6-CHANGELOG.md`

## Recommended apply method (Git patch)

1. Extract this ZIP to a temporary folder, not directly over the repository.
2. Open PowerShell in the root of the existing portfolio repository.
3. Apply the included unified patch:

```powershell
git apply "C:\path\to\extracted\V6-CAPEX-QC.patch"
```

4. Check the changed files with `git status` and `git diff`.

If `git apply` reports a conflict or a failed hunk, stop and send the error; do not force the patch.

## Alternative apply method (manual copy)

Instead of `git apply`, copy/merge the included `src` and `public` folders into the repository root and allow the listed files to be replaced. Copy `V6-CHANGELOG.md` and this instruction file to the repository root. Do not use both apply methods.

Do not replace or delete `.git`, `node_modules`, `.env`, or unrelated project files.

## Git commands (PowerShell)

Run these after the patch has been applied and the local page has been checked:

```powershell
cd "D:\TITIP\New CV\Web Portofolio"

git status
git remote -v
npm run build
git diff --check

git add src/App.jsx src/data/portfolioData.js public/projects/qe-relokasi-capex/README-PORTFOLIO.md public/projects/qe-relokasi-capex/08-aiss-capex-closed-summary.png public/projects/qe-relokasi-capex/09-rab-usulan-final-reconciliation.png V6-CHANGELOG.md

git commit -m "feat: add CAPEX QC RAB reconciliation to portfolio"
git push origin main
```

If `git status` lists unrelated work, do not use `git add -A`; stage only the files listed above. Check that `origin` points to the intended GitHub repository before pushing.

If push is rejected as non-fast-forward, inspect and rebase first:

```powershell
git pull --rebase origin main
git push origin main
```

Do not use force push for this update.

If the build reports `vite` is missing, restore dependencies from the project root with `npm install`, then rerun `npm run build`.

If Vercel is connected to the GitHub repository, the push should trigger a deployment. Verify the deployment status and open the live site after it completes.
