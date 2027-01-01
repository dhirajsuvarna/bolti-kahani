// Writes the pictures drawn by art/kannada.mjs to art/scenes/ and art/icons/. Run: node tools/make-kannada-scenes.mjs
import { writeFileSync } from 'node:fs';
import { withIds } from '../art/art.mjs';
import { icons, scenes } from '../art/kannada.mjs';
for (const [day, list] of Object.entries(scenes))
  list.forEach((drawing, i) => {
    const file = `art/scenes/kn/${day}-scene-${i + 1}.svg`;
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
