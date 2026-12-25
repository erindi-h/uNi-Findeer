import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const read = file => readFileSync(new URL("../js/" + file, import.meta.url), "utf8");
const write = (file, text) => writeFileSync(new URL("./src/data/" + file, import.meta.url), text);

mkdirSync(new URL("./src/data/", import.meta.url), { recursive: true });
write("data.js", read("universities-data.js") + "\n" + read("data.js") + "\nexport default window.KU;\n");
write("utils.js", read("utils.js") + "\nexport default window.KUUtils;\n");