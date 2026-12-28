package avoir.cuotas

import java.time.LocalDate

private val enero = LocalDate.of(2027, 1, 31)

private fun comprobarReparto() {
    val plan = repartirCompra(100_000L, 3, enero)
    check(plan.map { it.centimos } == listOf(33_334L, 33_333L, 33_333L))
    check(plan.map { it.numero } == listOf(1, 2, 3))
    check(repartirCompra(101L, 3, enero).map { it.centimos } == listOf(34L, 34L, 33L))
}

private fun comprobarFechas() {
    fun fechas(inicio: String) = repartirCompra(300, 3, LocalDate.parse(inicio))
        .map { it.vence.toString() }

    check(fechas("2027-01-31") == listOf("2027-01-31", "2027-02-28", "2027-03-31"))
    check(fechas("2028-01-31") == listOf("2028-01-31", "2028-02-29", "2028-03-31"))
    check(fechas("2027-12-15") == listOf("2027-12-15", "2028-01-15", "2028-02-15"))
}

private fun comprobarLimites() {
    for ((total, meses) in listOf(-1L to 1, 0L to 1, 1L to 2, 120L to 0, 100L to -1, 100L to 61)) {
        val fallo = runCatching { repartirCompra(total, meses, enero) }.exceptionOrNull()
        check(fallo is IllegalArgumentException) { "Debía rechazar $total céntimos en $meses meses" }
    }
}

private fun comprobarTotales() {
    for (meses in 1..60) {
        val minimo = meses.toLong()
        for (total in listOf(minimo, minimo + 1, 99_999L, 100_000L, Long.MAX_VALUE)) {
            val plan = repartirCompra(total, meses, enero)
            check(plan.size == meses)
            check(plan.all { it.centimos > 0 })
            check(plan.fold(0L) { suma, cuota -> Math.addExact(suma, cuota.centimos) } == total)
            check(plan.first().centimos - plan.last().centimos <= 1L)
            check(plan.zipWithNext().all { (a, b) -> a.vence < b.vence && a.centimos >= b.centimos })
        }
    }
}

fun main() {
    comprobarReparto()
    comprobarFechas()
    comprobarLimites()
    comprobarTotales()
    println("Cuotas verificadas. Importes, vencimientos, límites y 300 combinaciones de plazo e importe.")
}
