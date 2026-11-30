import * as fs from 'fs';

const line = 'I was about to submit it when my cat sat on the keyboard and sent my resignation instead.';
fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/entry.txt', line, 'utf8');
