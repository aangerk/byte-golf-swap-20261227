import{readFileSync,writeFileSync,readdirSync}from'node:fs';
const f = readdirSync('/input')[0];
writeFileSync('/output/' + f.replace(/in$/, 'out'), readFileSync('/input/' + f, 'utf8').replace(/([^\n])([^\n])/ug, '$2$1'));
