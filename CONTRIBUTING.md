# Contributing to BunkIt

Thanks for wanting to help! BunkIt is small on purpose, so most contributions are quick to make and quick to review.

## Ways to help

- **Report a bug.** [Open an issue](https://github.com/RayyanRNKJ/bunkit/issues/new?labels=bug) with the numbers you entered, what you expected, what you saw, and your browser and device.
- **Suggest a feature.** [Open an issue](https://github.com/RayyanRNKJ/bunkit/issues/new?labels=enhancement) describing the problem it solves. Check the [roadmap](README.md#roadmap) and existing issues first.
- **Improve the docs.** Typos, clearer wording and better examples are always welcome.
- **Send code.** Pick an open issue, or open one first for anything bigger than a small fix so we can agree on the approach.

## Development setup

No install or build step is needed.

```bash
git clone https://github.com/<your-username>/bunkit.git
cd bunkit
# open index.html in a browser, or:
npx serve .
```

Run the logic tests with Node.js:

```bash
node test.js
```

## Ground rules for code

- **No dependencies.** BunkIt is one `index.html` with plain HTML, CSS and JavaScript. Please don't add frameworks, libraries or a build step.
- **Keep the logic pure.** Calculation code goes in the `<script id="bunkit-logic">` block: no DOM access, no storage. UI, storage and events go in `<script id="bunkit-app">`.
- **Test the math.** Any change to the logic needs matching cases in `test.js`, and `node test.js` must report 0 failed.
- **Use integer math** for comparisons against the target (see the comments in the logic block), so results never depend on floating-point rounding.
- **Respect the data format.** Saved data lives in `localStorage` under `bunkit:v1` and is described in [docs/05-data-schema.md](docs/05-data-schema.md). Don't break existing users' saved data; if the shape must change, migrate it.
- **Follow the design.** Colours, type and spacing come from the CSS variables at the top of `index.html` and the [Figma file](https://www.figma.com/design/DYDpJVzv9auoiwLOg1e4SO/Attendance-Calculator?node-id=0-1). For visual changes, open an issue with a sketch or screenshot first: the maintainer updates Figma before the code changes.

## Before you open a pull request

1. Branch from `main` with a short descriptive name, for example `fix-undo-after-delete`.
2. Run `node test.js`.
3. Check the app by hand in at least one browser:
   - light and dark mode
   - a phone-width window and a desktop-width window
   - empty state, a safe subject, a below-target subject
4. Keep the pull request focused on one change.

## Pull request description

Please include:

- **What** changed and **why** (link the issue, e.g. `Closes #12`).
- **How you tested it.**
- **Screenshots** (before and after) for any visual change.

## Commit messages

Write a short summary in the imperative mood, for example `Fix undo bar staying visible after delete`. Add a body if the reason isn't obvious.

## Code of conduct

Be kind and assume good intent. Harassment or personal attacks aren't tolerated in issues, pull requests or reviews.

## License

By contributing, you agree that your contributions are licensed under the project's [MIT License](LICENSE).
