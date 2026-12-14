# Entorno de desarrollo de What to do

## Instalación

La versión de Node figura en [el archivo .nvmrc](./.nvmrc). Con Node 16.20.2 y npm 8 activos, ejecuta `npm ci --ignore-scripts`. En Windows, `npm16.cmd` es un acceso opcional para equipos con Node instalado en `%LOCALAPPDATA%\Programs\Nodejs\node-v16.20.2-win-x64`.

Se mantienen Angular 7.1.4, AngularFire2 5.4.2 y Firebase 7.24.0 para reproducir la práctica original. [La configuración de npm](./.npmrc) permite las dependencias antiguas y omite los paquetes opcionales. Para una publicación real, primero hay que actualizar este entorno.

## Firebase de pruebas

1. Crea un proyecto de desarrollo y registra una aplicación web.
2. Sustituye el objeto `firebase` en `src/environments/environment.ts` y `src/environments/environment.prod.ts` con la configuración web de ese proyecto antes de probar cuentas reales. Estos archivos se empaquetan en el cliente y no deben contener credenciales administrativas.
3. Habilita correo y contraseña y, si vas a probarlo, Google en Authentication. Comprueba los dominios autorizados para el inicio de sesión local.
4. Crea una base de Firestore para pruebas y aplica [sus reglas](./firestore.rules) solo en ese proyecto. Las listas están en `usuarios/{uid}/listas` y las tareas en la subcolección `tareas` de cada lista.
5. Crea las cuentas de prueba en la consola de Authentication. La pantalla de registro todavía está pendiente. Inicia la aplicación con `npm start`. Entra con una cuenta de prueba, crea una lista y agrega una tarea. Al cerrar sesión y entrar con otra cuenta, la lista debe dejar de aparecer.

## Renderizado en servidor

```sh
npm run build:ssr
npm run serve:ssr
```

Abre [localhost:4000](http://localhost:4000). La autenticación espera a que se cargue el navegador.

## Visor

`npm run vistas:actualizar` genera el índice bajo `src/assets/project-code`. Los comandos de inicio y compilación también lo regeneran. Los archivos de entorno, ocultos dentro de `src` y `scripts`, y copias anteriores del visor quedan fuera del índice. Revisa el contenido antes de distribuir una compilación.
