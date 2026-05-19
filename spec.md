Brief 10 — Calculadora de presupuesto mensual

Formulario que resume ingresos vs gastos por categoría con visualización simple.
Calendario
Entrega	Plazo	Expectativa
Fase 1	Fin del encuentro	Cálculo + barras + validación en GitHub.
Fase 2	Domingo	Persistencia y comparación o escenarios.
Restricciones

- Sin backend; números mockeados o ingresados por el usuario, todo procesado en JS.

- El repositorio (incluido el historial de commits) evidencia el proceso de trabajo.
Fase 1 — Entrega al cierre de clase

- Input de ingreso mensual y al menos cuatro categorías de gasto con monto (alquiler, comida, transporte, ocio — pueden renombrar o añadir filas dinámicamente si lo documentan).

- Botón Calcular: mostrar total gastado, saldo (ingreso − gastos) y porcentaje por categoría con barras horizontales (div con width en % desde JS).

- Validar que todos los montos sean ≥ 0 y que el ingreso sea un número válido; mostrar errores bajo el formulario o junto al campo.
Fase 2 — Entrega hasta el domingo

- Guardar la última corrida en localStorage y restaurar al cargar la página (con botón “Borrar datos guardados” opcional).

- Botón Reiniciar formulario que limpie inputs y resultados sin recargar la página.

- Segundo escenario en pestañas o acordeón: “Mes actual” vs “Mes ajustado” con otro set de gastos mockeados que el usuario edita y compara (dos columnas de resultado o tabla comparativa).

- Copiar resumen al portapapeles si el navegador lo permite (navigator.clipboard con fallback: mostrar texto seleccionable en un <textarea>).

- README: límites de localStorage y navegadores probados.
Entrega en GitHub

- Rama main actualizada el domingo con Fase 2 completa.

- Múltiples commits claros (validación, gráficos, persistencia, UX); integrantes en README.