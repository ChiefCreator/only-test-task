import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const PATHS = (() => {
  const buildDir = path.resolve(__dirname, "..", "build");
  const srcDir = path.resolve(__dirname, "..", "src");

  return {
    build: {
      dir: buildDir,
      faviconsDir: path.join(buildDir, "favicons"),
    },
    src: {
      dir: srcDir,
      indexFile: path.join(srcDir, "index.tsx"),
    },
    public: {
      dir: path.resolve(__dirname, "..", "public"),
    },
    static: {
      dir: path.resolve(__dirname, "..", "static"),
    },
  };
})();