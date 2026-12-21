# 🐱 Gatos Corp

Juego *idle* de una empresa de **trading** llevada por gatos. Empiezas solo, en un cuarto pequeño con una caja y una laptop, y vas creciendo hasta tener un edificio de 8 pisos.

## Qué tiene

| Parte | Qué hace |
|---|---|
| 📈 Órdenes | Los clientes mandan órdenes y tus traders las hacen |
| 📊 Mercado | Compras o vendes ATUN, OVI y MIAU según las noticias y los analistas |
| 🍳 Cocina | Hora del almuerzo, cocineros y mesas |
| 🏥 Enfermería | Los gatos se enferman y se curan con camas y enfermeras |
| 😺 Ánimo | Cada gato está feliz o triste. Tócalo para felicitarlo, darle un bono o despedirlo |
| 💰 Día de pago | Pagar normal, pagar doble o pagar mañana |
| 👔 Jefe | Horario, pausas, publicidad, seguro, cursos y meta de la junta |
| 📅 Años | El juego no se acaba: cada 30 días es un año nuevo |

La moneda del juego es **$BCT**. El saldo vive en el navegador (localStorage). La billetera es un prototipo: **los retiros están desactivados** y el juego nunca pide frases semilla ni claves privadas.

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | Todo el juego (HTML, CSS y JavaScript, sin framework) |
| `personajes.webp` | Sprites de los gatos (de Riftborn) |
| `moneda.png` | La moneda $BCT |
| `vercel.json` | Ajustes para publicarlo en Vercel |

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
