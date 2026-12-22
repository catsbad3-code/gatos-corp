# 🐱 Gatos Corp

Juego *idle* de una empresa de **trading** llevada por gatos. Empiezas solo, en una casa en ruinas, con la ropa rota, una caja y una laptop, y vas creciendo hasta tener un edificio de 9 pisos.

## Qué tiene

| Parte | Qué hace |
|---|---|
| 📈 Órdenes | Los clientes mandan órdenes y tus traders las hacen |
| 📊 Mercado | Compras o vendes ATUN, OVI y MIAU según las noticias y los analistas |
| 🎓 Escuela | Matriculas gatos principiantes en clases; al graduarse entran a trabajar por la mitad de precio |
| 🍳 Cocina | Hora del almuerzo, cocineros y mesas |
| 🏥 Enfermería | Los gatos se enferman y se curan con camas y enfermeras |
| 😺 Ánimo | Cada gato está feliz o triste. Tócalo para felicitarlo, darle un bono o despedirlo |
| 💰 Día de pago | Pagar normal, pagar doble o pagar mañana |
| 👔 Jefe | Horario, pausas, publicidad, seguro, cursos y meta de la junta |
| 📅 Años | El juego no se acaba: cada 30 días es un año nuevo |

Las **monedas** del juego viven en el navegador (localStorage) y no son BCT. **Los retiros están desactivados** y el juego nunca pide frases semilla ni claves privadas.

## Pagos con BCT (Ronin)

Los pisos, ampliar la oficina y remodelar se pagan con una transacción de BCT a la tesorería. Los precios están en **dólares** en `api/_nucleo.js` y se cobran en BCT al cambio del momento (DexScreener). Lo demás se compra con monedas del juego, que no son BCT.

Se encienden solos al poner estas variables en Vercel (Settings → Environment Variables) y volver a publicar:

| Variable | Qué es |
|---|---|
| `GC_TESORERIA` | Dirección **pública** que recibe el BCT. Mejor una billetera nueva solo para este juego: así un mismo envío no se puede usar también en BadCats |
| `UPSTASH_REDIS_REST_URL` y `UPSTASH_REDIS_REST_TOKEN` | La base de datos donde se apuntan las compras |

Sin ellas el juego funciona como antes, todo con monedas. En la base de datos, `gc:ventas` son las ventas y `gc:repetidas` los pagos dobles que hay que devolver a mano.

Pruebas: `node --test pruebas/pagos.test.js` y `python3 pruebas/navegador.py`.

## Carpetas

| Carpeta / archivo | Qué hay dentro |
|---|---|
| `index.html` | La página: solo el HTML y la lista de scripts |
| `css/estilos.css` | Todos los estilos |
| `img/` | `gatos.webp` (los gatos de la empresa: 10 personajes × 6 poses, el jefe es el gato rojo) y `moneda.png` ($BCT) |
| `js/nucleo/` | Utilidades, datos (pisos, empleados, mejoras), cálculos de la empresa y misiones |
| `js/dibujo/` | Vista isométrica, paredes, muebles, gatos, escena, caminar y dibujar cada fotograma |
| `js/negocio/` | Mercado, órdenes, día de pago, junta, asuntos del jefe y ánimo de los gatos |
| `js/interfaz/` | Pestañas, tarjetas, botones y billetera |
| `api/` | El servidor: precios, cotizar y comprobar pagos en Ronin |
| `pruebas/` | Pruebas de los pagos |
| `js/inicio/` | Lo que se gana sin estar y el bucle que arranca el juego |
| `vercel.json` | Ajustes para publicarlo en Vercel |

Los scripts se cargan **en el orden de `index.html`** (el número de cada archivo ayuda a verlo). Si creas uno nuevo, añádelo a esa lista en su sitio.

## Buscar algo rápido

| Quiero cambiar… | Mira en |
|---|---|
| Precios, sueldos, pisos | `js/nucleo/02-datos.js` |
| Felicidad, ritmo de trabajo, alquiler | `js/nucleo/03-empresa.js` |
| Cómo se ve un piso o un mueble | `js/dibujo/02-paredes.js`, `03-muebles.js`, `05-escena.js` |
| Asuntos y decisiones del jefe | `js/negocio/05-eventos.js` |
| Día de pago, almuerzo, enfermos | `js/negocio/03-nomina.js` y `06-animo.js` |
| Escuela y clases para principiantes | `js/negocio/07-escuela.js` |
| La casa en ruinas y sus trastos | `js/dibujo/08-trastos.js` |
| Pestañas y textos de la pantalla | `js/interfaz/01-paneles.js` |

## Probarlo en tu computadora

```bash
python3 -m http.server 8080
```

Luego abre http://localhost:8080

## Publicarlo en Vercel

1. Entra en vercel.com con tu cuenta de GitHub.
2. Pulsa **Add New… → Project** y elige el repositorio **gatos-corp**.
3. En *Framework Preset* deja **Other**. No hace falta *Build Command*.
4. Pulsa **Deploy**.
5. Cada vez que se une una PR a `main`, Vercel publica la versión nueva solo.
