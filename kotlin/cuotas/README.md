# Una compra de S/ 1 000 en tres cuotas

Al redondear cada cuota a S/ 333,33 se pierde un céntimo. En este ejemplo trabajo con enteros y reparto el sobrante desde la primera cuota.

| Cuota | Vencimiento | Importe |
| --- | --- | ---: |
| 1 | 31 de enero de 2027 | S/ 333,34 |
| 2 | 28 de febrero de 2027 | S/ 333,33 |
| 3 | 31 de marzo de 2027 | S/ 333,33 |
| | **Total** | **S/ 1 000,00** |

Para marzo vuelvo al día 31. Si hubiera calculado cada fecha a partir de la anterior, el vencimiento se habría quedado en el 28.

[Ver el cálculo](Cuotas.kt) · [Leer las pruebas](CuotasTest.kt) · [Cambiar el plazo en la web](https://mysticc101.github.io/avoir-android/proyecto/#cuotas)

## Ejecutar las pruebas

Con el JDK y el [compilador de Kotlin](https://kotlinlang.org/docs/command-line.html), desde esta carpeta.

```sh
kotlinc Cuotas.kt CuotasTest.kt -include-runtime -d cuotas.jar
java -jar cuotas.jar
```

Las pruebas cubren años bisiestos, el cambio de año, entradas inválidas y la suma exacta en 300 combinaciones de plazo e importe. [GitHub Actions](../../.github/workflows/cuotas.yml) ejecuta las mismas pruebas al cambiar la muestra.

Escribí este ejemplo independiente para explicar una decisión de Avoir. Se limita a una compra sin intereses de 1 a 60 cuotas con al menos un céntimo por pago. Las fechas son ilustrativas. No incluye los ciclos de facturación de un banco ni requiere Android o datos personales.
