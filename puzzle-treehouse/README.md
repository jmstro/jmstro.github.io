# Puzzle Treehouse

66 thinking games for kindergarten through 5th grade, made for iPad. Works with no internet once it has been opened one time.

- `index.html` starts the app. Games live in `js/grade-*.js`, one file per grade.
- `sw.js` saves everything on the device. After changing any file, change the name on its `CACHE` line so iPads pick up the new version.
- Names, stars and levels stay on each device. Nothing is sent anywhere.
- Fonts: Lilita One and Andika (SIL Open Font License).
