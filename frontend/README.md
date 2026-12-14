# Trekora frontend

React 19, TypeScript, and Vite application. The starter screen is in `src/App.tsx`.

## UI foundation

- Tailwind CSS 4 is enabled through `@tailwindcss/vite`; its stylesheet entry is `src/index.css`.
- CSS Grid helpers live in `src/styles/grid.css`: use `.grid-auto-fit` or `.grid-sidebar`, or use Tailwind grid utilities.
- Routes are declared in `src/router.tsx`; `RouterProvider` is mounted in `src/main.tsx`.
- TanStack Query uses the shared `queryClient` in `src/lib/queryClient.ts`, mounted at the app root.
- Framer Motion transition and variant defaults are exported from `src/lib/motion.ts`.
- Embla's React hook and types are re-exported from `src/lib/useEmbla.ts`.

Example imports:

```tsx
import { motion } from 'framer-motion'
import { useQuery } from '@tanstack/react-query'
import { useEmblaCarousel } from '../lib/useEmbla'
import { fadeInUp } from '../lib/motion'
```

Add screens to the route table and wrap data access in `useQuery`/`useMutation` hooks. Keep remote API functions alongside the feature that owns them.

Install the declared frontend packages with `npm install` after network access to the npm registry is available.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```
