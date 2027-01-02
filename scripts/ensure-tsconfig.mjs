import { existsSync, readFileSync, writeFileSync } from "node:fs";

const tsconfigPath = "tsconfig.json";

const fallback = {
  compilerOptions: {
    target: "ES2017",
    lib: ["dom", "dom.iterable", "esnext"],
    allowJs: true,
    skipLibCheck: true,
    strict: true,
    noEmit: true,
    esModuleInterop: true,
    module: "esnext",
    moduleResolution: "bundler",
    resolveJsonModule: true,
    isolatedModules: true,
    jsx: "react-jsx",
    incremental: true,
    baseUrl: ".",
    plugins: [{ name: "next" }],
    paths: {
      "@/*": ["./src/*"],
    },
  },
  include: [
    "next-env.d.ts",
    "**/*.ts",
    "**/*.tsx",
    ".next/types/**/*.ts",
    ".next/dev/types/**/*.ts",
    "**/*.mts",
  ],
  exclude: ["node_modules"],
};

if (!existsSync(tsconfigPath)) {
  writeFileSync(tsconfigPath, `${JSON.stringify(fallback, null, 2)}\n`);
  process.exit(0);
}

const current = JSON.parse(readFileSync(tsconfigPath, "utf8"));
const paths = current.compilerOptions?.paths?.["@/*"];
const hasAlias = Array.isArray(paths) && paths.includes("./src/*");

if (!hasAlias || current.compilerOptions?.baseUrl !== ".") {
  current.compilerOptions = {
    ...current.compilerOptions,
    baseUrl: ".",
    paths: {
      ...current.compilerOptions?.paths,
      "@/*": ["./src/*"],
    },
  };
  writeFileSync(tsconfigPath, `${JSON.stringify(current, null, 2)}\n`);
}
