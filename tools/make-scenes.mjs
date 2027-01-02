// Writes the pictures drawn by art/hindi.mjs and art/kannada.mjs to art/scenes/ and art/icons/. Run: node tools/make-scenes.mjs
import { writeFileSync } from 'node:fs';
import { withIds } from '../art/art.mjs';
import * as hi from '../art/hindi.mjs';
import * as kn from '../art/kannada.mjs';
for (const [language, { scenes, icons }] of Object.entries({ hi, kn })) {
  for (const [day, list] of Object.entries(scenes))
    list.forEach((drawing, i) => {
      const file = `art/scenes/${language}/${day}-scene-${i + 1}.svg`;
      writeFileSync(
        file,
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 400"><title>${day}, scene ${i + 1}</title>${withIds(drawing)}</svg>\n`,
      );
      console.log(file);
    });
  for (const [name, drawing] of Object.entries(icons))
    writeFileSync(
      `art/icons/${name}.svg`,
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><title>${name}</title>${withIds(drawing)}</svg>\n`,
    );
}
