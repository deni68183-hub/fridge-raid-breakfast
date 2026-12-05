// Entry for make.fun bounty "Fridge Raid Breakfast: The $5 Student Recipe Contest"
// (u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6).
// The task: one complete recipe for a 10-minute, high-protein breakfast a student can cook from
// a basic fridge (eggs, oats, yogurt, bread, frozen veg) — catchy name, ingredient list with
// amounts, numbered steps in order, and a rough protein figure per serving. This entry is a
// one-pan egg and frozen-veg scramble finished with Greek yogurt, piled on toast: no chopping,
// no second pan, about 24 g of protein. The gate takes UTF-8 text of 1 to 1000 characters at
// /output/entry.txt, so the program writes the recipe below there unchanged.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const recipe = [
  'Deadline Scramble on Toast (serves 1, 10 minutes)',
  'Ingredients: 3 eggs; 100 g frozen mixed veg; 2 tbsp Greek yogurt; 1 slice bread; 1 tsp oil; salt, pepper, chili flakes.',
  'Steps:',
  '1. Toast the bread; set aside.',
  '2. Heat oil in one pan on medium; add frozen veg straight from the bag, 3 minutes, until hot and dry.',
  '3. Beat eggs with salt and pepper; pour over veg.',
  '4. Stir gently 2 minutes until just set and still glossy.',
  '5. Off the heat, fold in yogurt and chili flakes; pile onto toast.',
  'Protein: about 24 g per serving. One pan, no chopping, washing-up: one fork.',
].join('\n');

const outputPath = join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.txt');
writeFileSync(outputPath, recipe, 'utf8');
console.log(`fridge-raid-breakfast: wrote ${outputPath} (${recipe.length} characters, Deadline Scramble on Toast)`);
