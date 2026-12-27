# Avoir para Android

Creé Avoir para organizar mis pagos, entender en qué gasto y saber cuánto puedo gastar hoy sin quedarme corto a fin de mes. Funciona sin conexión, sin anuncios y sin cuenta obligatoria.

**[Probar Avoir en el navegador](https://mysticc101.github.io/avoir-android/)** · [Cómo construí la app](https://mysticc101.github.io/avoir-android/proyecto/) · [Vídeo de 16 segundos](https://mysticc101.github.io/avoir-android/assets/beta17/recorrido.mp4)

[![Avoir. Cuentas, gastos y presupuesto diario en Android.](docs/assets/beta17/portada.jpg)](https://mysticc101.github.io/avoir-android/)

**[Descargar la APK 2.0.2 beta](https://github.com/mysticc101/avoir-android/releases/download/v2.0.2/Avoir-2.0.2.apk)** · [Notas de versión](https://github.com/mysticc101/avoir-android/releases/tag/v2.0.2) · [Uptodown](https://avoir.uptodown.com/android)

Android 8 o posterior. Aquí publico la APK, la web y el código de la demostración. Mantengo el código de Android en privado.

## Tu día a día

Si te dan dinero para comprar algo por encargo, puedes separar ese importe de tus ingresos personales. También puedes seguir préstamos, guardar garantías y comprobar las cifras del mes en PDF, Excel o CSV.

[Registra un gasto de ejemplo](https://mysticc101.github.io/avoir-android/proyecto/#registro) y mira cómo cambia el presupuesto diario. Si transfieres dinero entre tus cuentas, cambia el saldo de cada una y se conserva el total.

| ¿Cuánto queda para hoy? | ¿En qué gasté? | ¿Cuánto salió de cada cuenta? |
|:---:|:---:|:---:|
| [![Inicio y presupuesto diario](docs/assets/beta17/inicio.webp)](https://mysticc101.github.io/avoir-android/) | [![Nuevo movimiento](docs/assets/beta17/compra.webp)](https://mysticc101.github.io/avoir-android/proyecto/#registro) | [![Análisis por cuenta](docs/assets/beta17/gasto.webp)](https://mysticc101.github.io/avoir-android/#recorrido) |

## Tarjetas, cuotas y avisos del banco

**[Pruébalo con una compra de S/ 900](https://mysticc101.github.io/avoir-android/proyecto/#cuotas)**. En tres cuotas sin intereses pagarías S/ 300 al mes. En seis, S/ 150. Separé la deuda del dinero disponible para que el pago de la tarjeta desde otra cuenta no duplique el gasto.

**[¿Ya registré ese pago?](https://mysticc101.github.io/avoir-android/proyecto/#aviso)** Con permiso del usuario, Avoir propone movimientos a partir de los avisos que Android entrega de las fuentes elegidas. Puedes revisar cada propuesta y vincularla con una compra anterior.

| Próximos pagos | Plan de cuotas | Avisos por revisar |
|:---:|:---:|:---:|
| [![Deuda, límite y próximo pago](docs/assets/beta17/credito.webp)](docs/assets/beta17/credito.webp) | [![Detalle de las cuotas pendientes](docs/assets/beta17/movimiento.webp)](docs/assets/beta17/movimiento.webp) | [![Bandeja de avisos del banco](docs/assets/beta17/banco.webp)](docs/assets/beta17/banco.webp) |

## El cierre del mes en Excel

Diseñé un libro con nueve hojas visibles y catorce gráficos. Para verificar que los números cuadraban, contrasté los totales con un cálculo independiente sobre **10 500 movimientos de prueba**. También comprobé que al actualizar el libro se conservaran una hoja y una anotación añadidas por el usuario.

[![Ampliar el panel de Excel con presupuesto, gastos y patrimonio](docs/assets/beta17/libro.webp)](https://mysticc101.github.io/avoir-android/proyecto/#excel)

## Cómo construí la app

Desarrollé Avoir en **Kotlin y Java** con vistas nativas y Jetpack Compose. Los movimientos se guardan en Room y la sincronización con Firebase es opcional.

- **Avisos repetidos.** Probé dos situaciones distintas. Un aviso repetido debe contar una sola vez y cinco pagos distintos del mismo importe deben conservarse por separado.
- **Boletas.** Integré CameraX y ML Kit para reconocer productos en el teléfono. [Reparte una compra](https://mysticc101.github.io/avoir-android/proyecto/#reparto) y comprueba cuánto sale de la cuenta, cuánto te corresponde y cuánto queda por recuperar.
- **Pagos desde Planes.** Guardé el pago y el movimiento en una misma transacción de Room. Si el gasto coincide con uno que ya registraste, puedes cerrar el recordatorio sin volver a descontarlo. [Próximos pagos](docs/assets/beta20/pagos.png) · [Elegir cuenta](docs/assets/beta20/pagar.png)
- **Análisis personalizable.** Puedes [mover los gráficos](docs/assets/beta20/orden.png) y ver [cómo se distribuye el gasto por día](docs/assets/beta20/semana.png). El orden se guarda por perfil.
- **Previsión de fin de mes.** Separo los pagos ya previstos del gasto habitual y limito el peso de las compras atípicas al proyectar los días restantes. [Comparar dos meses](docs/assets/beta20/ritmo.png) · [Ver el cálculo](docs/assets/beta20/perspectiva.png)

Las capturas de Análisis y Planes son de la beta 2.0.2. Las demás y el vídeo corresponden a la 1.7.0. Todos los datos son de ejemplo.

## Cómo probar la demostración

En la web reproduje los cálculos en JavaScript sin dependencias. Con Node.js 20 o posterior, ejecuta `node --test` desde la raíz del repositorio.

- [Saldos y presupuesto](docs/saldo.js) · [Pruebas](test/saldo.test.js)
- [Cuotas y proyección de ahorro](docs/proyecciones.js) · [Pruebas](test/proyecciones.test.js)
- [Reparto y avisos](docs/proyecto/calculo.js) · [Pruebas](test/reparto.test.js) de las 81 combinaciones de porciones, los céntimos impares y los cambios de decisión.

Para abrir la web localmente, ejecuta `python -m http.server 8000 --bind 127.0.0.1 --directory docs` con Python 3 y visita [la demostración local](http://127.0.0.1:8000/proyecto/).

<details>
<summary>Instalar o actualizar</summary>

1. Si ya usas Avoir, guarda una copia desde tu perfil. Si Android no ofrece actualizar, conserva la instalación anterior y comprueba que sea la misma edición.
2. Descarga la [APK firmada](https://github.com/mysticc101/avoir-android/releases/download/v2.0.2/Avoir-2.0.2.apk). Puedes comprobarla con su [SHA-256](https://github.com/mysticc101/avoir-android/releases/download/v2.0.2/SHA256.txt).
3. Abre el archivo en Android. Si el sistema pide permiso para instalar, concédelo solo a esa fuente y retíralo al terminar.

</details>

[Privacidad](https://mysticc101.github.io/avoir-android/privacidad/) · [Eliminar cuenta](https://mysticc101.github.io/avoir-android/eliminar-cuenta/) · [Contacto](mailto:ce488710@gmail.com)
