# Instrucciones para Claude (Gatos Corp)

## Cómo hablar con el dueño
- **Siempre en español**, simple y paso a paso (tablas y pasos numerados). También los commits, las PR y los textos del juego.
- Nunca pedir ni aceptar claves privadas, contraseñas ni frases semilla en el chat.
- Enviar capturas de lo que se cambia.

## Solicitudes de cambios (PR)
- Al terminar cada trabajo, manda la PR a `main` sin esperar a que lo pida.
- Si ya hay una PR abierta de la rama de trabajo, sube los cambios a esa rama y actualiza su título y descripción.
- **Nunca unir (merge) una PR**: las une solo el dueño.
- Al final, dar el enlace de la PR y los pasos para publicarla (Merge pull request → Confirm merge → esperar a Vercel).

## Datos del proyecto
- JavaScript sin framework, separado por carpetas (`js/nucleo`, `js/dibujo`, `js/negocio`, `js/interfaz`, `js/inicio`), estilos en `css/` e imágenes en `img/`. Se publica en Vercel desde `main`.
- Los scripts son clásicos (no módulos) y se cargan en el orden de `index.html`: un archivo nuevo va en esa lista, en su sitio.
- Antes de subir: abrir el juego en el navegador (vertical 390×780 y horizontal 844×390) y revisar que no haya errores en la consola.
- Pisos, ampliar y remodelar se pagan con BCT real (`api/`); los precios van en dólares. Al tocar pagos, pasar `node --test pruebas/pagos.test.js` y `python3 pruebas/navegador.py`.
- Los retiros no existen todavía: las monedas viven en el navegador y se pueden falsear. No pagarlas con BCT sin que el servidor calcule lo ganado y haya límite diario y fondo de premios.
- Higgsfield gasta créditos del dueño: solo con su permiso.
