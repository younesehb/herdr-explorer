// Prints what a social card render would print (the README hero's terminal line); the card itself is assets/hero.png.
const dim = (s) => `\x1b[2m${s}\x1b[0m`, green = (s) => `\x1b[32m${s}\x1b[0m`;
console.log(`${green("✓")} Rendered social card ${dim("640×360, 16 KB")}`);
console.log(`  ${dim("→")} assets/hero.png`);
