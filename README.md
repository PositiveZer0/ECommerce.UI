# ECommerce UI

React, TypeScript, Vite, and Material UI frontend for the clothing store graduation project.

The current storefront uses local mock data for audiences, categories, brands, search, and browsing. It does **not yet call the backend**, so the UI can be run on its own. Cart state is currently held in memory.

The women’s and men’s sample products use the same local image paths and product IDs as the backend seed. Images are served from `ECommerce/public/images/products/`; The UI still uses its own mock data until GraphQL integration is implemented.

## Prerequisites

- Node.js and npm. The current dependencies support Node.js 20.19 or later on the Node 20 line; Node.js 20.20.2 has been used locally. Node.js 20 is out of support, so use a supported compatible Node version where possible.
- Git, if cloning the repository.

Check your installation:

```powershell
node --version
npm.cmd --version
```

The commands below use PowerShell on Windows. On macOS or Linux, use `npm` in place of `npm.cmd`.

## Run locally

From the repository root:

```powershell
cd ECommerce
npm.cmd ci
npm.cmd run dev
```

Open the local URL printed by Vite, normally <http://localhost:5173/>. If that port is in use, Vite will print a different one. Stop the server with `Ctrl+C`.

`npm ci` installs the versions in `package-lock.json`; it replaces any existing `node_modules` directory. Run it again when the lockfile changes. If `npm` is not recognized, install Node.js and open a new terminal with Node on its PATH. `npm.cmd` also avoids PowerShell script execution policy problems that can affect `npm.ps1`.

## Checks

Run these commands from `ECommerce/`:

```powershell
npm.cmd run lint
npm.cmd run test -- --run
npm.cmd run build
```

The test command runs Vitest once. For watch mode, use `npm.cmd test`. The build performs TypeScript checks and produces a `dist/` directory; `npm.cmd run preview` serves that build locally.

## Project layout

- `ECommerce/src/pages/home/` — storefront page, components, and UI tests.
- `ECommerce/src/data/` — local mock storefront and product data.
- `ECommerce/src/components/` — shared navigation and footer.
- `ECommerce/src/theme.ts` — Material UI theme.

The related backend is in the separate [ECommerce.BE repository](https://github.com/PositiveZer0/ECommerce.BE). See its README for SQL Server and API setup.
