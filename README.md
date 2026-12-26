<p align="center">
  <a href="https://mysticc101.github.io/avoir-android/"><img src="docs/assets/avoir-portada.png" width="100%" alt="Avoir para Android. Tu dinero, con calma."></a>
</p>

Creé **Avoir** para organizar mis pagos, entender en qué gasto y ver dónde puedo ahorrar. Es una app gratuita para Android que puedes usar sin crear una cuenta.

**[Probar el reparto de una cena en el navegador](https://mysticc101.github.io/avoir-android/proyecto/)** · [Ver la app en 24 segundos](https://mysticc101.github.io/avoir-android/assets/recorrido.mp4) · [Visitar la web](https://mysticc101.github.io/avoir-android/)

[Descargar APK de la beta 1.6.6](https://github.com/mysticc101/avoir-android/releases/download/v1.6.6/Avoir-1.6.6.apk) · [Uptodown](https://avoir.uptodown.com/android) · Android 8 o posterior

## Tu día a día en Avoir

Desliza el dedo por la gráfica para consultar tu saldo en otra fecha. Revisa cuánto puedes gastar hoy y programa tus próximos pagos.

| Registra una compra | Revisa tu mes | Sigue tus metas |
|:---:|:---:|:---:|
| [![Registro de gasto con calculadora y categorías](docs/assets/registro.webp)](docs/assets/registro.webp) | [![Calendario de gastos del mes en modo oscuro](docs/assets/oscuro/analisis.webp)](docs/assets/oscuro/analisis.webp) | [![Avance del fondo de emergencia y del viaje a Cusco](docs/assets/metas.webp)](docs/assets/metas.webp) |
| Calcula el total y elige la categoría. | Compara tus gastos con los del mes anterior. | Suma aportes y mira cuánto te falta. |

## Una cena compartida

Si pago S/ 74 por la mesa y mi parte suma S/ 36, quiero que mi cuenta refleje el pago completo y que el presupuesto solo descuente lo mío. Si llega el aviso del banco, puedo vincularlo a la misma compra.

| Escanea la boleta | Revisa el aviso del banco | Divide la cuenta |
|:---:|:---:|:---:|
| [![Productos e importes detectados en una boleta](docs/assets/boleta.webp)](docs/assets/boleta.webp) | [![Cobro que coincide con un gasto registrado](docs/assets/aviso.webp)](docs/assets/aviso.webp) | [![Reparto de una cena por productos](docs/assets/reparto.webp)](docs/assets/reparto.webp) |
| Toma una foto y corrige los importes si hace falta. | Vincula el cobro con tu compra para evitar duplicados. | Marca qué compartiste y cuánto te deben. |

[Ver el reparto y la revisión del aviso en Android · 13 s](https://mysticc101.github.io/avoir-android/assets/compartir-y-vincular.mp4)

## Presupuesto, cuentas y reportes

- **Presupuesto.** Fija límites por categoría y recibe avisos si sube una suscripción.
- **Cuentas.** Registra ingresos, transferencias y devoluciones en distintas monedas. Compara tus saldos con los del banco.
- **Reportes.** Importa Excel, CSV o TXT. Consulta tus meses en un solo libro con Mi Excel o descarga el reporte mensual en PDF o CSV.

[Personaliza Inicio con widgets](https://mysticc101.github.io/avoir-android/#widgets) · [Ver la guía de bienvenida](https://mysticc101.github.io/avoir-android/assets/bienvenida.mp4)

## Cómo desarrollé Avoir

Desarrollé la app en **Kotlin y Java** con vistas de Android y **Jetpack Compose**. Para leer las boletas usé CameraX y ML Kit. Los movimientos se guardan en el teléfono con Room y la sincronización con Firebase es opcional.

[Decisiones de diseño y pruebas](https://mysticc101.github.io/avoir-android/proyecto/#desarrollo) · [Versiones y cambios](https://github.com/mysticc101/avoir-android/releases)

Aquí publico la web, las demostraciones y las versiones descargables. Mantengo el código de la app en un repositorio privado. Las capturas y los videos muestran datos de ejemplo.

## Privacidad e instalación

Puedes proteger la app con PIN o huella y crear copias cifradas. La sincronización y la lectura de avisos bancarios se activan por separado.

<details>
<summary>¿Qué notificaciones puede leer Avoir?</summary>

Android concede acceso amplio a las notificaciones. Avoir analiza en el teléfono solo las de las aplicaciones que elijas. Si añades un banco manualmente, tendrás que revisar sus avisos antes de guardar cada movimiento. Algunos avisos agrupados o con formatos incompatibles pueden pasar inadvertidos. Avoir no abre tu correo ni realiza pagos.

</details>

<details>
<summary>Cómo instalar o actualizar Avoir</summary>

Si ya usas Avoir, guarda una copia cifrada desde Perfil antes de actualizar. **Conserva tu instalación** si Android no ofrece actualizarla. Las ediciones de prueba pueden guardar sus datos por separado.

1. Descarga la APK de la [beta 1.6.6](https://github.com/mysticc101/avoir-android/releases/tag/v1.6.6). Puedes verificar su [SHA-256](https://github.com/mysticc101/avoir-android/releases/download/v1.6.6/SHA256.txt).
2. Abre el archivo. Si Android solicita permiso para instalar desde el navegador, concédelo solo a esa fuente y revócalo al terminar.

En Ajustes → Idioma puedes elegir español, inglés, francés o portugués. Algunas pantallas siguen en español.

</details>

[Privacidad](https://spendly-privacidad-fad0c.web.app/privacidad/) · [Eliminar mi cuenta](https://spendly-privacidad-fad0c.web.app/eliminar-cuenta/) · [Escríbeme](mailto:ce488710@gmail.com)
