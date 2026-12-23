// Página inicial (/) = página 6 (formato da VideoShop, public/pagina6).
// /pagina2 e /pagina02 = a antiga principal (public/pagina3).
// A página 2 de antes (cópia da WiSkills, public/pagina2) fica em /pagina2-antiga.
// Para voltar a principal anterior: no build do package.json, troque pagina6.mjs por pagina3.mjs.
import fs from "node:fs"
const copiar = (de, para) => { fs.mkdirSync(`out/${para}`, { recursive: true }); fs.copyFileSync(`out/${de}/index.html`, `out/${para}/index.html`) }
copiar("pagina2", "pagina2-antiga")
copiar("pagina3", "pagina2")
copiar("pagina3", "pagina02")
copiar("pagina6", ".")
console.log("página 6 ativa em /; antiga principal em /pagina2")
