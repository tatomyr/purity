# Development

Use **node 24.15+**.

Install prerequisites once: `bash bin/install.sh`.

To serve the library locally on port 8081 run `bash bin/serve.sh`.

Make sure your code is compiled (run `bash bin/compile.sh` to start compilation in watch mode; if you've changed a file that isn't a typescript file, you have to re-run this command).

> **Tip:** You may use `npm start` to combine those two commands.

To explore examples, visit http://localhost:8081/public/examples/.

## Code minification

To minify files run `bash bin/minify.sh` script.

## Code linting

Use `npm run lint` to lint the code.

## Testing

To run unit tests use `npm run test` or `npm run coverage` command from the project root.

This repository contains example projects covered with end-to-end tests.
To run them continuously use `npm run cypress`.
Run `npm run e2e` to run e2e tests in headless Chrome.

## Versions

When a pull request changes what the library does, bump its version with `npm version patch --no-git-tag-version`, or with `minor` for a new feature.
The `versions` job of the pull request fails when `src/purity.ts` or the Purity Todo example changed and its version did not.
The `no version bump` label on the pull request skips that job, for a change that alters no behaviour.

## Pre-commit

If you've run the install script, the hook should be already in place.
To add the git hook to the project manually, run the following command from the project root:

```bash
ln -s ../../bin/pre-commit.sh .git/hooks/pre-commit
```
