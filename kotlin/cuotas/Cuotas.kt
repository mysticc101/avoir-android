package avoir.cuotas

import java.time.LocalDate
import java.time.YearMonth

data class Cuota(val numero: Int, val vence: LocalDate, val centimos: Long)

/**
 * Compra sin intereses. Los céntimos indivisibles van a las primeras cuotas.
 * Cada vencimiento parte del día original, aunque febrero sea más corto.
 */
fun repartirCompra(totalCentimos: Long, meses: Int, primerVencimiento: LocalDate): List<Cuota> {
    require(meses in 1..60) { "Elige entre 1 y 60 cuotas" }
    require(totalCentimos >= meses) { "Cada cuota debe tener al menos un céntimo" }

    val base = totalCentimos / meses
    val sobrante = totalCentimos % meses
    val inicio = YearMonth.from(primerVencimiento)
    val dia = primerVencimiento.dayOfMonth

    return List(meses) { indice ->
        val mes = inicio.plusMonths(indice.toLong())
        val fecha = mes.atDay(minOf(dia, mes.lengthOfMonth()))
        val centimos = if (indice < sobrante) base + 1 else base
        Cuota(indice + 1, fecha, centimos)
    }
}
