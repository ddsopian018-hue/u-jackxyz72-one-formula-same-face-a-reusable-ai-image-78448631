import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Locked-face formula: verbatim character block + frozen style/light, only scene/pose/outfit slots change. */
const text = `ONE FORMULA, SAME FACE. NARA VEL, locked: 28, oval face, straight nose, full lower lip, almond dark-brown eyes, thick straight brows, mole on left cheek, chin-length black bob, blunt fringe, warm tan skin. Paste verbatim first, always.
TEMPLATE: [NARA block]+{scene}+{pose}+{outfit}+"photoreal portrait, 85mm f/2.8, soft window light from camera-left, amber-teal palette, shallow depth, natural skin texture, no beauty filter, same face, same hairstyle." Only slots change.
SAME NARA, 3 SCENES: 1){rainy neon alley, dusk}{over-shoulder glance, half-smile}{red trench coat} 2){sunlit bookshop}{seated, chin on hand, direct gaze}{cream knit} 3){misty ridge, dawn}{arms crossed, calm stare}{olive parka, orange scarf}. Mole, bob, brows identical.
CHECKLIST: mole+bob+brows unchanged? light soft from left, no flash? palette amber-teal, no neon creep? skin textured, not plastic? Any no: reroll, seed locked, fix only the failing slot. Consistency is copy-paste discipline, not luck.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text);
console.log(`entry.txt written: ${text.length} chars`);
