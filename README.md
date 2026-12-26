# Avoir para Android

Creé Avoir para organizar mis pagos y saber cuánto puedo gastar hasta fin de mes. La app funciona sin conexión y permite sincronizar los movimientos con una cuenta opcional.

**[Probar un movimiento](https://mysticc101.github.io/avoir-android/proyecto/)** · [Ver la aplicación](https://mysticc101.github.io/avoir-android/) · [Vídeo de 16 segundos](https://mysticc101.github.io/avoir-android/assets/beta17/recorrido.mp4)

[![Avoir. Cuentas, gastos y presupuesto diario en Android.](docs/assets/beta17/portada.jpg)](https://mysticc101.github.io/avoir-android/)

**[Descargar la APK 1.7.0 beta](https://github.com/mysticc101/avoir-android/releases/download/v1.7.0/Avoir-1.7.0.apk)** · [Notas de versión](https://github.com/mysticc101/avoir-android/releases/tag/v1.7.0) · [Uptodown](https://avoir.uptodown.com/android)

Gratis desde Android 8. Este repositorio contiene la web, una demostración interactiva y sus pruebas. El código de la app Android se mantiene en privado.

## Del registro al presupuesto

Elige una cuenta, registra un gasto y mira cuánto te queda por día. Una transferencia cambia los saldos de las dos cuentas y mantiene el total. Puedes probar los tres tipos de movimiento con [datos de ejemplo](https://mysticc101.github.io/avoir-android/proyecto/#registro).

| Inicio | Nuevo movimiento | Movimientos |
|:---:|:---:|:---:|
| ![Saldo y presupuesto](docs/assets/beta17/inicio.webp) | ![Registrar un gasto](docs/assets/beta17/compra.webp) | ![Historial con filtros](docs/assets/beta17/historial.webp) |

## Una cena de S/ 74, un gasto de S/ 36

Cuando pago la cuenta de dos personas, el banco me muestra el total. Para saber cuánto me queda de presupuesto necesito distinguir lo que consumí de lo que me deben.

En la [demostración](https://mysticc101.github.io/avoir-android/proyecto/#reparto) puedes cambiar quién paga cada producto y decidir qué hacer con el aviso del banco. Con el reparto inicial, estos son los resultados.

| Decisión | Salió de la cuenta | Gasto propio | Por recuperar |
| --- | ---: | ---: | ---: |
| Vincular el aviso a la cena | S/ 74 | S/ 36 | S/ 38 |
| Registrar otra compra personal de S/ 74 | S/ 148 | S/ 110 | S/ 38 |

[![Prueba el reparto de una cena en Avoir](docs/proyecto/cena.jpg)](https://mysticc101.github.io/avoir-android/proyecto/#reparto)

## Cómo probar la demostración

Usé JavaScript sin dependencias para que se pueda revisar el cálculo sin instalar Android Studio. Con Node.js 20 o posterior, desde la raíz del repositorio, ejecuta `node --test`.

- [Cálculo del reparto](docs/proyecto/calculo.js). Trabajo en céntimos enteros y calculo el importe por recuperar a partir del total.
- [Interacción](docs/proyecto/reparto.js). Al cambiar un producto o la decisión sobre el aviso, recalculo los importes desde el reparto actual.
- [Pruebas](test/reparto.test.js). Cubren las 81 combinaciones de porciones, los cambios de decisión, los precios impares y los valores fuera de rango.

Para abrir la web localmente, ejecuta `python -m http.server 8000 --bind 127.0.0.1 --directory docs` con Python 3 y visita [la demostración local](http://127.0.0.1:8000/proyecto/).

## Cómo construí la app

Desarrollé Avoir en **Kotlin y Java** con vistas nativas y Jetpack Compose. Guardo los movimientos en Room y uso Firebase para la sincronización opcional.

| Boletas y reparto | Avisos bancarios | Tarjetas y cuotas |
|:---:|:---:|:---:|
| [![Cena dividida por producto](docs/assets/beta17/reparto.webp)](docs/assets/beta17/reparto.webp) | [![Pagos por revisar](docs/assets/beta17/banco.webp)](docs/assets/beta17/banco.webp) | [![Próximas cuotas de una tarjeta](docs/assets/beta17/credito.webp)](docs/assets/beta17/credito.webp) |

- **Boletas.** Integré CameraX y ML Kit para leer los productos en el teléfono. Antes de guardar se pueden corregir los importes y repartir la compra.
- **Avisos.** La detección depende del texto que entrega Android y de las fuentes elegidas. Probé que un aviso repetido contara una sola vez y que cinco pagos distintos del mismo importe se conservaran por separado.
- **Crédito.** Separé el cupo disponible del dinero propio. Al pagar la tarjeta desde otra cuenta, la compra original se cuenta una sola vez.

## El cierre del mes

Generé un libro de Excel con nueve hojas visibles y catorce gráficos. Contrasté los totales con un cálculo independiente sobre 10 500 movimientos de prueba. También verifiqué que la actualización conservara una hoja y una anotación añadidas al archivo.

[![Panel de Excel de Avoir, con presupuesto, gastos y patrimonio](docs/assets/beta17/libro.webp)](https://mysticc101.github.io/avoir-android/#excel)

Las pruebas de Android y Excel corresponden a la beta 1.7.0 y se ejecutaron por separado. Las capturas, el vídeo y el ejemplo web usan datos ficticios.

<details>
<summary>Instalar o actualizar</summary>

1. Si ya usas Avoir, guarda una copia desde tu perfil. Si Android no ofrece actualizar, conserva la instalación anterior y comprueba que sea la misma edición.
2. Descarga la [APK firmada](https://github.com/mysticc101/avoir-android/releases/download/v1.7.0/Avoir-1.7.0.apk). Puedes comprobarla con su [SHA-256](https://github.com/mysticc101/avoir-android/releases/download/v1.7.0/SHA256.txt).
3. Abre el archivo en Android. Si el sistema pide permiso para instalar, concédelo solo a esa fuente y retíralo al terminar.

</details>

[Privacidad](https://mysticc101.github.io/avoir-android/privacidad/) · [Eliminar cuenta](https://mysticc101.github.io/avoir-android/eliminar-cuenta/) · [Contacto](mailto:ce488710@gmail.com)
