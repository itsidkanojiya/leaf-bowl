# Leaf & Bowl

React + Vite site for Leaf & Bowl (Vadodara).

## Running the project when the folder is `leaf&bowl`

The `&` in the folder name breaks `npm run dev` on Windows. Use **one** of these:

### Option A: Directory junction (keep the folder name, open from a link)

In PowerShell or Command Prompt (from the **parent** of the project folder):

```cmd
cd "D:\Demo Project"
mklink /J "leaf-and-bowl" "leaf&bowl"
```

Then in Cursor: **File → Open Folder** → choose `D:\Demo Project\leaf-and-bowl`.  
Run `npm run dev` from the terminal. Everything runs from the junction path (no `&`), so the dev server and browser work.

### Option B: Rename the folder

Rename `leaf&bowl` to `leaf-and-bowl` (or any name without `&`). Reopen the project from the new path and run `npm run dev`.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
