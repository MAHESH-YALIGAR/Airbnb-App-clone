# 🚀 Expo Router + NativeWind v4 Complete Setup Guide

This guide details exactly how to set up a brand new Expo React Native project with **NativeWind v4** (Tailwind CSS) from start to finish. You can use this documentation anytime you need to create a new project.

---

### Step 1: Initialize the Expo Project
Create a new project using the default Expo Router template. Open your terminal in the folder where you want your project to live and run:
```bash
npx create-expo-app@latest ./ -y
```

### Step 2: Install Dependencies
NativeWind requires a few core libraries, plus Tailwind CSS itself as a development dependency. Run these two commands:
```bash
npm install nativewind react-native-reanimated react-native-safe-area-context
npm install --save-dev tailwindcss
```

### Step 3: Initialize Tailwind
Create the default `tailwind.config.js` file by running:
```bash
npx tailwindcss init
```

### Step 4: Configure `tailwind.config.js`
Open the generated `tailwind.config.js` file and replace its contents with this to ensure NativeWind scans your components and uses its preset:

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}", 
    "./components/**/*.{js,jsx,ts,tsx}"
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

### Step 5: Create Global CSS (`global.css`)
In the **root directory** of your project, create a file named `global.css` and add the standard Tailwind directives:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### Step 6: Configure `metro.config.js`
In the **root directory**, create a file named `metro.config.js`. This tells Metro (Expo's bundler) to process your Tailwind CSS file. Add the following code:

```javascript
const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname);

module.exports = withNativeWind(config, { input: "./global.css" });
```

### Step 7: Configure `babel.config.js`
In the **root directory**, create or edit `babel.config.js`. **This step is critical** so that NativeWind can translate `className` properties into React Native styles. 

```javascript
module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ["babel-preset-expo", { jsxImportSource: "nativewind" }],
      "nativewind/babel",
    ],
  };
};
```

### Step 8: Add TypeScript Support
If you are using TypeScript (default in new Expo projects), create a file named `nativewind-env.d.ts` in the **root directory** to enable autocomplete and type safety for your classes:

```typescript
/// <reference types="nativewind/types" />
```

### Step 9: Import CSS into Root Layout
Open your `app/_layout.tsx` file and add the import for your global CSS file at the **very top** (before any other imports):

```tsx
import '../global.css';

// ... rest of your imports
```

### Step 10: Start the Development Server
Because you changed crucial config files (`babel.config.js`, `metro.config.js`, `tailwind.config.js`), you **must clear the bundler cache** the first time you run it.

```bash
npx expo start -c
```
*(Or `npm run android -- --clear`)*

> [!TIP]
> **Done!** You can now use Tailwind classes using the `className` prop on components (e.g. `<View className="bg-blue-500 p-4 rounded-xl">`).
