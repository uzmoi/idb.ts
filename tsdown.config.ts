import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/index.ts", "src/schema/index.ts"],
  platform: "neutral",
  plugins: [
    // oxc minifier で mangleProps ができないため、暫定的にワークアラウンドで対応
    { name: "replace", transform: (code) => code.replaceAll("_inner", "a") },
    {
      name: "macro",
      transform: (code) => code.replaceAll(/#type-only[^]+?#end/g, ""),
    },
  ],
});
