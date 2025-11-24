# Mantine + react + vite rolldown error

Install with `npm i`
Run `npx rolldown-vite build`
And serve the build with `npx vite preview`

You'll see the error in console `Uncaught TypeError: can't access property "useId", import_react.default is undefined`

If you use rolldown vite 7.2.2 it work fine, only 7.2.3 or above (7.2.7 is latest at time of writing) causes this.

If you uninstall rolldown vite and just install vite (7.2.4 is latest at time of writing), it build and runs normally.