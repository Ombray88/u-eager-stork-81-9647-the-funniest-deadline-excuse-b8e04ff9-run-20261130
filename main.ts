import * as fs from 'fs';

const line = 'I was about to submit it when my cat sat on the keyboard and sent my resignation instead.';

if (line.length < 1 || line.length > 120) {
  throw new Error(`Invalid line length: ${line.length}`);
}
console.log('Entry length: ' + line.length + ' chars');
fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/entry.txt', line, 'utf8');
