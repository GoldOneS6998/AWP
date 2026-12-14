![What to do · Listas personales sincronizadas](./docs/portada.svg)

# What to do · Listas personales

Aplicación de Angular para organizar tareas por lista. Cada persona inicia sesión, crea listas y agrega descripciones y notas. Los cambios se sincronizan con Cloud Firestore y el borrado pide confirmación, tanto con el botón como con el gesto táctil.

[Gestión de listas](./src/app/listas/listas.component.ts) · [Acceso](./src/app/login/login.component.ts) · [Reglas de Firestore](./firestore.rules) · [Guía local](./INSTRUCCIONES.md)

## Prueba sin cuenta

El proyecto conserva Angular 7 y Angular Universal del [starter original](https://github.com/angular/universal-starter). Usa Node.js **16.20.2** y npm 8 en un entorno local aislado. Es un ejercicio académico con dependencias antiguas.

```sh
npm ci --ignore-scripts
npm test
npm start
```

Abre [localhost:4200](http://localhost:4200). La prueba simula el registro y el acceso con Firebase Auth y comprueba la persistencia de sesión, la recuperación de acceso, el manejo de errores y la generación del visor de código. No envía correos.

[Prueba de acceso](./scripts/verificar-login.js) · [Prueba de registro](./scripts/verificar-registro.js) · [Prueba del visor](./scripts/verificar-vistas.js)

El formulario de registro comprueba el correo, la longitud de la contraseña y la coincidencia de ambos campos. Durante una solicitud desactiva el envío para no duplicar el alta. Las pruebas simulan la creación de cuenta y los errores de red sin usar datos reales.

## Recorrido

| Ruta | Función |
| --- | --- |
| `/` y `/login` | Acceso con correo y contraseña o Google |
| `/registro` | Registro con correo y confirmación de contraseña |
| `/listas` y `/listas/:id` | Listas privadas y sus tareas |
| `/informacion_pagina` | Visor del código de la aplicación |

Para guardar datos, usa tu propio proyecto de pruebas y sigue la [configuración de Firebase y SSR](./INSTRUCCIONES.md). La instalación de la librería de service worker por sí sola no aporta funcionamiento sin conexión.
