# Change Record

- Added `module-login` and `module-customer` workspaces to the root dependency graph so the host registry can resolve each module during `yarn node scripts/test-registry.js`.
- Gave both feature packages a `package.json` with `exports`/`type: module` plus `rn-common-lib` as a declared dependency and ensured their JS imports include `.js` extensions for compatibility with Node ESM.
- Created simple screen exports under each module so the registry code can import components without missing files.
- Verified the registry script via `yarn install` and `yarn node scripts/test-registry.js`, which now prints the registered routes/tabs and exits successfully.
- Documented that `apps/hostapp` uses `nodeLinker: node-modules` so Metro sees an on-disk `setup_env.sh`, and noted that we now run a `postinstall` script (`scripts/link-hostapp-node-modules.js`) which creates a `apps/hostapp/node_modules` symlink back to the shared root `node_modules` so Gradle can find `react-native/ReactAndroid/gradle.properties`. Added a Metro config update that watches the repo root and maps all module requests to the root `node_modules`, so the dev server can resolve `@babel/runtime` (and every hoisted dependency) when bundling the host app.
- Created `apps/hostapp/src/registry/index.js` so `AppNavigator.jsx` can import the already-built registry via `./registry/index.js`, and ensured `packages/module-customer/src/registerCustomer.js` imports its screens using the actual `.jsx` extensions so Metro can find those files.

