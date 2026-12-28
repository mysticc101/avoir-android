# Avoir para Android

<img src="docs/assets/estreno.svg" alt="" width="34" height="34" align="middle"> **Próximamente en Google Play**

Creé Avoir para organizar mis pagos, entender en qué gasto y saber cuánto puedo gastar hoy sin quedarme corto a fin de mes. Puedes registrar movimientos sin conexión y sin crear una cuenta. Para proteger el acceso puedes usar la seguridad de Android o un PIN de Avoir.

**[Probar Avoir en el navegador](https://mysticc101.github.io/avoir-android/#demo)** · [Cómo construí la app](https://mysticc101.github.io/avoir-android/proyecto/) · [Vídeo de 16 segundos](https://mysticc101.github.io/avoir-android/assets/beta17/recorrido.mp4)

[![Avoir. Cuentas, gastos y presupuesto diario en Android.](docs/assets/beta17/portada.jpg)](https://mysticc101.github.io/avoir-android/)

Aquí comparto la demo web y una [muestra de Kotlin con pruebas automatizadas](kotlin/cuotas). El proyecto Android completo se mantiene privado.

## Tu día a día

Si te dan dinero para comprar algo por encargo, puedes separar ese importe de tus ingresos personales. También puedes seguir préstamos, guardar garantías y comprobar las cifras del mes en PDF, Excel o CSV.

[Compara una compra y un retiro](https://mysticc101.github.io/avoir-android/proyecto/#registro) y mira cómo cambia el presupuesto diario. Si transfieres dinero entre tus cuentas, cambia el saldo de cada una y se conserva el total.

| ¿Cuánto queda para hoy? | ¿En qué gasté? | ¿Cuánto salió de cada cuenta? |
|:---:|:---:|:---:|
| [![Inicio y presupuesto diario](docs/assets/beta17/inicio.webp)](https://mysticc101.github.io/avoir-android/) | [![Nuevo movimiento](docs/assets/comprobantes/adjunta.webp)](https://mysticc101.github.io/avoir-android/proyecto/#registro) | [![Análisis por cuenta](docs/assets/beta17/gasto.webp)](https://mysticc101.github.io/avoir-android/#recorrido) |

## Tarjetas, cuotas y avisos del banco

**[Prueba con S/ 1,000 en tres cuotas](https://mysticc101.github.io/avoir-android/proyecto/#cuotas)**. La primera queda en S/ 333.34 y las otras dos en S/ 333.33. Separé la deuda del dinero disponible para que el pago de la tarjeta desde otra cuenta no duplique el gasto.

**[¿Ya registré ese pago?](https://mysticc101.github.io/avoir-android/proyecto/#aviso)** Con permiso del usuario, Avoir propone movimientos a partir de los avisos que Android entrega de las fuentes elegidas. Puedes revisar cada propuesta y vincularla con una compra anterior.

| Próximos pagos | Plan de cuotas | Avisos por revisar |
|:---:|:---:|:---:|
| [![Deuda, límite y próximo pago](docs/assets/beta17/credito.webp)](docs/assets/beta17/credito.webp) | [![Detalle de las cuotas pendientes](docs/assets/beta17/movimiento.webp)](docs/assets/beta17/movimiento.webp) | [![Bandeja de avisos del banco](docs/assets/beta17/banco.webp)](docs/assets/beta17/banco.webp) |

## El cierre del mes en Excel

Diseñé un libro con nueve hojas visibles y quince gráficos. Puedes elegir entre cinco colores al crearlo y cambiar el estilo después en el mismo archivo. Para verificar que los números cuadraban, contrasté los totales con un cálculo independiente sobre **10 500 movimientos de prueba**. También comprobé que al actualizar el libro se conservaran una hoja y una anotación añadidas por el usuario.

[![Ampliar el panel de Excel con presupuesto, gastos y patrimonio](docs/assets/libro/inicio.webp)](https://mysticc101.github.io/avoir-android/#excel)

## Gratis y Avoir Plus

La gestión diaria de cuentas, movimientos, cuotas y presupuestos seguirá siendo gratis. En la [demo de Plus](https://mysticc101.github.io/avoir-android/#plus) puedes corregir una boleta, registrar un aviso y seguir esos gastos en Inicio y en el diario de Excel. También puedes comparar pagos durante 90 días y ver cómo queda Inicio con los cinco estilos en claro y oscuro. La suscripción aún no está a la venta. La prueba de 10 días incluye la vista previa de Excel. El archivo se habilita al pagar.

| Función | Gratis | Plus |
| --- | --- | --- |
| Excel | Demo interactiva de las nueve hojas | Creación y actualización del archivo con el plan de pago |
| Avisos bancarios | 15 al mes y 3 reglas activas | Sin límite de avisos ni reglas |
| Boletas | 5 al mes | Sin límite mensual |
| Fotos de movimientos | Guardado local y acceso desde Garantía | Respaldo opcional con el plan de pago, aún sin activar |
| Comparar formas de pago | 1 comparación al mes | Sin límite mensual |
| Apariencia | Jade, modo claro y oscuro | 5 estilos con sus iconos y los 11 widgets |

[Actualizar el ejemplo sin perder la nota](https://mysticc101.github.io/avoir-android/proyecto/#excel) · [Probar cómo cuento una boleta de dos fotos](https://mysticc101.github.io/avoir-android/proyecto/#plus)

<details>
<summary>Ver los ejemplos de Excel, avisos y pagos en Android</summary>

<p align="center">
  <img src="docs/assets/libro/excel.png" width="30%" alt="Excel ampliado por categorías de gasto">
  <img src="docs/assets/plus/avisos.png" width="30%" alt="Un aviso de Café Luna clasificado en Alimentación">
  <img src="docs/assets/plus/pagos.png" width="30%" alt="Saldo después de la segunda cuota de una compra">
</p>

</details>

## Cómo construí la app

Desarrollé Avoir en **Kotlin y Java** con vistas nativas y Jetpack Compose. Los movimientos se guardan en Room y la sincronización con Firebase es opcional.

- **Avisos repetidos.** Probé dos situaciones distintas. Un aviso repetido debe contar una sola vez y cinco pagos distintos del mismo importe deben conservarse por separado.
- **Boletas.** Integré CameraX y ML Kit para reconocer productos en el teléfono. Si guardas la foto, la comprimo y cifro en el dispositivo. [Reparte una compra](https://mysticc101.github.io/avoir-android/proyecto/#reparto) y comprueba cuánto sale de la cuenta, cuánto te corresponde y cuánto queda por recuperar.
- **Metas de ahorro.** Puedo [simular el plazo](docs/assets/libro/meta.png), registrar un aporte o [transferir dinero entre cuentas](docs/assets/libro/aporte.png). Guardé la transferencia y el avance de la meta en una sola operación para evitar que se duplique el gasto.
- **Pagos desde Planes.** Guardé el pago y el movimiento en una misma transacción de Room. Si el gasto coincide con uno que ya registraste, puedes cerrar el recordatorio sin volver a descontarlo. [Próximos pagos](docs/assets/libro/pagos.png) · [Elegir cuenta](docs/assets/beta20/pagar.png)
- **Análisis personalizable.** Puedes [mover los gráficos](docs/assets/beta20/orden.png) y ver [cómo se distribuye el gasto por día](docs/assets/beta20/semana.png). El orden se guarda por perfil.
- **Previsión de fin de mes.** Separo los pagos ya previstos del gasto habitual y limito el peso de las compras atípicas al proyectar los días restantes. [Comparar dos meses](docs/assets/beta20/ritmo.png) · [Ver el cálculo](docs/assets/beta20/perspectiva.png)

Las capturas, el vídeo y la demostración usan datos de ejemplo.

## Cómo probar la demostración

**Kotlin.** [Cálculo de cuotas](kotlin/cuotas/Cuotas.kt) · [Pruebas de importes y vencimientos](kotlin/cuotas/CuotasTest.kt) · [Ejecutar en tu equipo](kotlin/cuotas#ejecutar-las-pruebas)

**Web.** Reproduje los cálculos en JavaScript sin dependencias. Con Node.js 20 o posterior, ejecuta `node --test` desde la raíz del repositorio.

- [Boletas, proyección y diario de la demo](docs/ensayo.js) · [Pruebas](test/ensayo.test.js)
- [Saldos y presupuesto](docs/saldo.js) · [Pruebas](test/saldo.test.js)
- [Cuotas y proyección de ahorro](docs/proyecciones.js) · [Pruebas](test/proyecciones.test.js)
- [Reparto y avisos](docs/proyecto/calculo.js) · [Pruebas](test/reparto.test.js) de las 81 combinaciones de porciones, los céntimos impares y los cambios de decisión.

Para abrir la web localmente, ejecuta `python -m http.server 8000 --bind 127.0.0.1 --directory docs` con Python 3 y visita [la demostración local](http://127.0.0.1:8000/proyecto/).

[Privacidad](https://mysticc101.github.io/avoir-android/privacidad/) · [Eliminar cuenta](https://mysticc101.github.io/avoir-android/eliminar-cuenta/) · [Contacto](mailto:avoir.support@gmail.com)
