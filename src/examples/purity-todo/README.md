# Purity Todo

The app demonstrates the capabilities of the Purity framework with a todo app example.

It finds the pictures of the tasks with [Wikimedia Commons](https://commons.wikimedia.org/) or [Openverse](https://openverse.org/).

## Privacy

The app keeps the tasks in the browser's local storage.
To find a task picture, it sends the task text from the browser to the image provider, which also serves the picture.

## Versioning

Run `bash src/examples/purity-todo/bump.sh` in the pull request that changes the app, so an installed app loads the new files.
The script increments the minor version in the `manifest.json` file and the `purity-todo.sw.js` file, and sets the release date in the `manifest.json` file.
