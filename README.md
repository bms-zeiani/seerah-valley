# Seerah course

A 3D course on the Seerah. It starts with Ibrahim and Ismail (AS) and works towards the life of the Prophet Muhammad ﷺ.

- `index.html`: the lessons and the valley of Makkah
- `river/index.html`: the family river, a map of who's who

It's a plain website, so there's nothing to install or build.

## For the agent putting this on GitHub

1. Put everything in this folder at the top level of the repository, so that `index.html` sits at the root. Include the hidden `.nojekyll` file.
2. Commit to the `main` branch and push.
3. In the repository, open Settings, then Pages. Choose "Deploy from a branch", `main` and `/ (root)`, then save.
4. Wait for the deployment to finish. Open the site address and check that the valley loads, then press "Family river" and check that the river loads too.
5. Send the owner the site address.

Please don't edit, minify, reformat or rename any of the files. The text and its sources have been checked, and the paths are relative.

If the owner wants the site to stay private, check with them first. A GitHub Pages site can be open to anyone who has the address.

## Updating it later

Replace the files with the ones in the newer zip, then commit and push again. Remove any file that isn't in the newer zip.

## On an iPad

Open the site address in Safari. To keep it like an app, tap Share, then "Add to Home Screen". Lesson progress is saved in that browser only.

## Credits

The 3D drawing uses three.js r128 (MIT licence, in `lib/`). Lettering comes from Google Fonts, so the first visit needs the internet.
