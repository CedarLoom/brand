// Checks tokens.json: every "<ratio>:1 on <ground>" in a color's description is the computed WCAG 2 contrast and meets the target that description names, and every theme has the tokens and rated grounds of light.
import {readFileSync} from 'node:fs';

const tokens = JSON.parse(readFileSync(new URL('tokens.json', import.meta.url), 'utf8'));
const problems = [];

// The linear sRGB channels of a color value; a channel outside sRGB is clipped, as browsers do.
function linear({colorSpace, components: [x, y, z], hex}) {
  if (hex) {
    return hex
      .match(/\w\w/g)
      .map((byte) => parseInt(byte, 16) / 255)
      .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  }
  if (colorSpace !== 'oklch') throw new Error(`tokens.json: color space ${colorSpace} needs a hex value`);
  const a = y * Math.cos((z * Math.PI) / 180);
  const b = y * Math.sin((z * Math.PI) / 180);
  const l = (x + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (x - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (x - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ].map((c) => Math.min(1, Math.max(0, c)));
}

function luminance(token) {
  const alias = /^\{(.+)\}$/.exec(token.$value);
  if (alias) return luminance(alias[1].split('.').reduce((group, key) => group[key], tokens));
  const [r, g, b] = linear(token.$value);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(one, other) {
  const [dark, light] = [luminance(one), luminance(other)].sort((a, b) => a - b);
  return (light + 0.05) / (dark + 0.05);
}

// The colors of a theme as [name, token, rated grounds as [ratio, ground]].
function colors(theme) {
  return Object.entries({...theme, ...theme.chart})
    .filter(([, token]) => token.$value)
    .map(([name, token]) => [
      name,
      token,
      [...token.$description.matchAll(/([\d.]+):1 on ([\w-]+\w)/g)].map(([, ratio, ground]) => [ratio, ground]),
    ]);
}

const shape = (theme) => JSON.stringify(colors(theme).map(([name, , rated]) => [name, rated.map(([, ground]) => ground)]));

for (const [name, theme] of Object.entries(tokens.color)) {
  if (name.startsWith('$')) continue;
  if (shape(theme) !== shape(tokens.color.light)) problems.push(`color.${name} has other tokens or rated grounds than color.light`);
  for (const [key, token, rated] of colors(theme)) {
    const target = Number(/target ([\d.]+):1/.exec(token.$description)?.[1] ?? 0);
    if (rated.length && !target && !token.$description.includes('no target')) problems.push(`color.${name}: ${key} names no target`);
    for (const [stated, ground] of rated) {
      const ratio = contrast(token, theme[ground]);
      const rounded = (Math.floor(ratio * 10) / 10).toFixed(1); // down, so that a stated ratio is never too good
      const pair = `color.${name}: ${key} on ${ground} is ${ratio.toFixed(2)}:1`;
      if (ratio < target) problems.push(`${pair}, below its target ${target}:1`);
      if (rounded !== stated) problems.push(`${pair}: state ${rounded}:1 instead of ${stated}:1`);
    }
  }
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
