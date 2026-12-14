const assert = require('assert');
const fs = require('fs');
const path = require('path');

require('./generar-vistas');
const output = path.resolve(__dirname, '../src/assets/project-code');
const {files} = JSON.parse(fs.readFileSync(path.join(output, 'index.json'), 'utf8'));
assert(files.some(file => file.path === 'src/app/listas/listas.component.ts'));
assert(!files.some(file => file.path.startsWith('src/environments/') || file.path.includes('/.')));
const ids = new Set(files.filter(file => file.viewable).map(file => file.id + '.txt'));
const copies = fs.readdirSync(output).filter(name => /^[a-f0-9]+\.txt$/.test(name));
assert.deepStrictEqual(new Set(copies), ids);
console.log('OK: el visor coincide con el índice y excluye la configuración de Firebase.');
