const blockedTerms = [
  'gun','rifle','pistol','ammo','ammunition','knife','switchblade','taser','pepper spray',
  'vape','nicotine','cigarette','weed','thc','cbd','alcohol','beer','vodka','casino','betting'
];

export function validateProductPrompt(prompt) {
  const text = prompt.toLowerCase();
  const hit = blockedTerms.find(term => text.includes(term));
  if (hit) {
    throw new Error('This product category is not supported by this demo app. Try a regular consumer product such as headphones, laptop stand, backpack, keyboard, or kitchen tool.');
  }
}
