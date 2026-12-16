# Publish to GitHub

The GitHub connection available in this session can inspect and modify files in existing repositories, but it does not expose a repository-creation action. The project is therefore packaged locally and is ready for its first push.

## 1. Create an empty repository

Create `machine001-code/msim-living-campus` on GitHub. Choose Public or Private as desired. Do not initialize it with a README, license, or `.gitignore`; this avoids an unrelated initial commit.

## 2. Push this project

Extract `msim-living-campus.zip`, open a terminal in the extracted `msim-living-campus` folder, and run:

```bash
git init -b main
git add .
git commit -m "Initial MSIM alpha prototype"
git remote add origin https://github.com/machine001-code/msim-living-campus.git
git push -u origin main
```

If Git asks for your identity, configure the name and email you want attached to your commits. GitHub authentication may use Git Credential Manager, GitHub CLI, or your existing SSH setup.

Alternatively, use GitHub Desktop: add the extracted folder as an existing local repository, commit the files, then publish it to `machine001-code/msim-living-campus`.

## 3. Enable GitHub Pages

In the new repository, open **Settings → Pages** and set the build/deployment source to **GitHub Actions**. The included workflow runs `npm test` before deploying the static site.

## 4. Verify

Check the **Actions** tab. The `Deploy MSIM to GitHub Pages` workflow should show a successful test job followed by a deployment job. The Pages URL will be shown in the deployment summary.
