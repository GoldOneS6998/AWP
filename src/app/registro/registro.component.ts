import {isPlatformBrowser} from '@angular/common';
import {Component, Inject, PLATFORM_ID} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {AngularFireAuth} from 'angularfire2/auth';

@Component({
  selector: 'app-registro',
  templateUrl: './registro.component.html',
  styleUrls: ['../login/login.component.css']
})
export class RegistroComponent {
  formulario: FormGroup;
  procesando = false;
  registrado = false;
  error = '';

  constructor(fb: FormBuilder, private auth: AngularFireAuth, @Inject(PLATFORM_ID) private plataforma: Object) {
    this.formulario = fb.group({
      correo: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmar: ['', Validators.required]
    });
  }

  async registrar(): Promise<void> {
    if (!isPlatformBrowser(this.plataforma) || this.procesando || this.registrado) { return; }
    const correo = (this.formulario.value.correo || '').trim();
    this.formulario.get('correo').setValue(correo);
    const {password, confirmar} = this.formulario.value;
    if (this.formulario.invalid) {
      this.error = 'Escribe un correo válido y una contraseña de al menos ocho caracteres.';
      return;
    }
    if (password !== confirmar) {
      this.error = 'Las contraseñas deben coincidir.';
      return;
    }
    this.procesando = true;
    this.error = '';
    try {
      await this.auth.auth.createUserWithEmailAndPassword(correo, password);
      this.registrado = true;
      this.formulario.reset();
    } catch (error) {
      this.error = error.code === 'auth/network-request-failed'
        ? 'Revisa la conexión e inténtalo de nuevo.'
        : 'No pudimos crear la cuenta. Revisa los datos o intenta iniciar sesión.';
    } finally {
      this.procesando = false;
    }
  }
}
