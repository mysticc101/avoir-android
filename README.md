# Avoir para Android

Creé Avoir para organizar mis pagos, saber en qué gasto y encontrar dónde puedo ahorrar. Quería poder anotar una compra en el momento, aunque estuviera sin conexión, y revisar las cuentas con más calma en Excel.

**[Ver la aplicación](https://mysticc101.github.io/avoir-android/)** · [Probar el reparto de una cena](https://mysticc101.github.io/avoir-android/proyecto/) · [Vídeo de 16 segundos](https://mysticc101.github.io/avoir-android/assets/beta17/recorrido.mp4)

[![Avoir para Android. Cuentas y presupuesto del día en la pantalla de inicio.](docs/assets/beta17/portada.jpg)](https://mysticc101.github.io/avoir-android/)

**[Descargar Avoir 1.7.0 beta](https://github.com/mysticc101/avoir-android/releases/download/v1.7.0/Avoir-1.7.0.apk)** · [Notas de versión](https://github.com/mysticc101/avoir-android/releases/tag/v1.7.0) · [Uptodown](https://avoir.uptodown.com/android)

Android 8 o posterior. Gratis y con cuenta opcional.

## Tu día a día

| Registra una compra | Revisa una fecha | Sigue tus metas |
|:---:|:---:|:---:|
| [![Gasto con tarjeta y calculadora](docs/assets/beta17/compra.webp)](docs/assets/beta17/compra.webp) | [![Compras de un día en Análisis](docs/assets/beta17/dia.webp)](docs/assets/beta17/dia.webp) | [![Metas de ahorro y aportes](docs/assets/beta17/meta.webp)](docs/assets/beta17/meta.webp) |

## Una cena de S/ 74, un gasto de S/ 36

Si pago por todos, de mi cuenta salen S/ 74. Mi parte son S/ 36 y quedan S/ 38 por recuperar. Esa diferencia fue el punto de partida del reparto por producto.

[Prueba el ejemplo en el navegador](https://mysticc101.github.io/avoir-android/proyecto/). Cambia quién comparte las papas y verás cómo se ajustan los dos importes.

| Reparto por producto | Avisos del banco | Próximas cuotas |
|:---:|:---:|:---:|
| [![Dividir una cena](docs/assets/beta17/reparto.webp)](docs/assets/beta17/reparto.webp) | [![Avisos por revisar](docs/assets/beta17/banco.webp)](docs/assets/beta17/banco.webp) | [![Calendario de cuotas](docs/assets/beta17/credito.webp)](docs/assets/beta17/credito.webp) |

## Cómo lo construí

Desarrollé Avoir en **Kotlin y Java** con vistas nativas de Android y Jetpack Compose. Aquí mantengo la web, el ejemplo interactivo y las versiones instalables. El código de la aplicación se mantiene en un repositorio privado.

- **Sin conexión.** Guardo los movimientos en Room. La sincronización con Firebase es opcional.
- **Boletas y avisos.** Integré CameraX y ML Kit para leer boletas en el teléfono. Si llega un aviso compatible, puedes revisar la cuenta, editar la nota y vincularlo a la compra que ya registraste. La detección depende de lo que Android entregue.
- **Crédito.** Separé el cupo disponible del dinero propio. Registrar el pago de la tarjeta desde otra cuenta evita volver a sumar la compra como gasto.
- **Exportación.** Genero un libro XLSX con nueve hojas visibles y catorce gráficos. Probé la exportación con 10 500 movimientos de ejemplo y verifiqué que la actualización respeta las hojas personales y la columna de apuntes.

[![Panel de Excel de Avoir con ingresos, gastos, presupuesto y patrimonio](docs/assets/beta17/libro.webp)](https://mysticc101.github.io/avoir-android/#excel)

Las capturas, el vídeo y las pruebas usan datos de ejemplo.

<details>
<summary>Instalación y actualización</summary>

1. Si ya usas Avoir, guarda una copia desde tu perfil. Si Android no ofrece actualizar la app, conserva la instalación anterior y comprueba la edición.
2. Descarga la [APK firmada](https://github.com/mysticc101/avoir-android/releases/download/v1.7.0/Avoir-1.7.0.apk). Puedes verificar el archivo con su [SHA-256](https://github.com/mysticc101/avoir-android/releases/download/v1.7.0/SHA256.txt).
3. Abre el archivo en Android. Si te pide permiso de instalación, concédelo solo a esa fuente y retíralo al terminar.

</details>

[Privacidad](https://mysticc101.github.io/avoir-android/privacidad/) · [Eliminar cuenta](https://mysticc101.github.io/avoir-android/eliminar-cuenta/) · [Escríbeme](mailto:ce488710@gmail.com)
