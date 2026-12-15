import * as fs from "node:fs";
import * as path from "node:path";

// Same-face recipe, v2 form: a locked anchor sheet (MIRA SOL) with numeric
// face proportions, a frozen style/light block, pinned model settings, and
// a four-check QC ladder that maps each failure to one knob. The recipe is
// assembled from ordered blocks so the locked parts stay visibly separate
// from the swappable scene slots.
const blocks: string[] = [
  "LOCKED RECIPE—{slots} only.",
  "1 FACE,render ref.png,paste:'MIRA SOL,heart face 1.35:1,wide cheekbones,narrow chin;almond eyes 1 eye-width apart,#3B2416,thick straight brows;straight nose 1 eye wide;full lower lip #9C4A3C;skin #C68863,pores,faint freckles,2mm mole left jaw;hair #1E140F jaw bob,centre part,left tucked.'",
  "2 STYLE+LIGHT,append:'gouache editorial,matte grain,#D96C33/#2E5E5A/#F2E3C9+face hexes,soft key 45° left 4500K,teal fill right 1/3,amber rim hair-right,low contrast,85mm.'Neg:photoreal,gloss,fringe.",
  "3 RUN:Flux/SDXL,IP-Adapter ref .75,denoise .55,CFG5,seed4217+scene#,detailer .35.",
  "TEMPLATE:[1]+{scene:studio}+{pose:3/4}+{wardrobe:rust coat}+{camera:waist-up}+[2]",
  "SCENES:A{rainy tram,glance back,teal raincoat}B{bookshop,chin-on-hand,cream knit}C{ridge dawn,arms crossed,olive parka}—mole/part/key fixed.",
  "QC 4/4:face mole/part/gap?No→ref .85.Light left/rim right?No→denoise .45.Palette matte?No→CFG4.Eyes/hands clean?No→detailer .5,seed+100.Reuse:swap[1],keep[2][3].",
];

function renderRecipe(): string {
  const joined = blocks.join("\n");
  // Hard budget for this bounty: the recipe must stay at or under 1000 chars.
  if (joined.length > 1000) {
    throw new Error("recipe over budget: " + joined.length + " > 1000 chars");
  }
  return joined;
}

function emitEntry(): void {
  const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  fs.mkdirSync(targetDir, { recursive: true });
  const payload = renderRecipe();
  fs.writeFileSync(path.join(targetDir, "entry.txt"), payload, "utf8");
  console.log("wrote entry.txt (" + payload.length + " chars) to " + targetDir);
}

emitEntry();
