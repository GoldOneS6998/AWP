const assert = require('assert');
const fs = require('fs');
const vm = require('vm');
const ts = require('typescript');
const {FormBuilder} = require('@angular/forms');
const source = fs.readFileSync('src/app/registro/registro.component.ts', 'utf8');
const compiled = ts.transpileModule(source, {
  compilerOptions: {module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2017, experimentalDecorators: true}
});
const exported = {};
vm.runInNewContext(compiled.outputText, {
  exports: exported,
  require: name => name === 'angularfire2/auth' ? {AngularFireAuth: class {}} : require(name)
});

async function run() {
  const calls = [];
  const auth = {createUserWithEmailAndPassword: async email => calls.push(email)};
  const build = platform => new exported.RegistroComponent(new FormBuilder(), {auth}, platform);
  const form = build('browser');
  const password = require('crypto').randomBytes(16).toString('hex');
  const valid = {correo: ' demo@example.test ', password, confirmar: password};
  await form.registrar();
  form.formulario.setValue({...valid, confirmar: 'diferente'});
  await form.registrar();
  assert.strictEqual(calls.length, 0);
  const ssr = build('server');
  ssr.formulario.setValue(valid);
  await ssr.registrar();
  assert.strictEqual(calls.length, 0);
  form.formulario.setValue(valid);
  await Promise.all([form.registrar(), form.registrar()]);
  assert.deepStrictEqual(calls, ['demo@example.test']);
  assert.strictEqual(form.registrado, true);
  assert.strictEqual(form.formulario.value.password, null);
  auth.createUserWithEmailAndPassword = async () => { throw {code: 'auth/network-request-failed'}; };
  const offline = build('browser');
  offline.formulario.setValue(valid);
  await offline.registrar();
  assert.strictEqual(offline.registrado, false);
  assert.strictEqual(offline.procesando, false);
  assert.ok(offline.error.includes('conexión'));
  console.log('OK: registro simulado, validación, duplicados, SSR y error de red.');
}

run().catch(error => { console.error(error); process.exitCode = 1; });
