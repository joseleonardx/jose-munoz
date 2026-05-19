# JmNexgen - Calculadora de Presupuesto Mensual

Aplicación web interactiva desarrollada con tecnologías nativas (**Vanilla Web Architecture**) para gestionar de forma eficiente la relación entre ingresos mensuales y gastos distribuidos por categorías.

Este proyecto forma parte de una entrega estructurada en dos fases para asegurar la implementación de buenas prácticas de desarrollo frontend, validación estricta de datos y persistencia en el cliente.

---

## 👥 Integrante del Equipo
* **José Muñoz** - Líder Técnico & Frontend Developer


---

## 🚀 Estado del Proyecto: Fase 1 (En Desarrollo)

### Características de la Fase 1 (Entrega Actual)
- [x] **Estructura Semántica:** Formulario HTML5 estructurado para el ingreso de datos financieros.
- [x] **Entradas Soportadas:** Control de ingreso mensual total y 4 categorías base de gastos: Alquiler, Comida, Transporte y Ocio.
- [x] **Motor de Validación:** Control estricto de tipos de datos en el cliente. Asegura montos mayores o iguales a cero ($\ge 0$) e ingresos válidos antes de procesar la información.
- [x] **Cálculos en Tiempo Real:** Procesamiento en JavaScript para determinar el total gastado, saldo neto restante (Ingresos − Gastos) y el impacto porcentual de cada categoría.
- [x] **Indicadores Visuales:** Renderizado dinámico de barras horizontales de progreso mediante la manipulación del estilo del DOM (`width` porcentual).

### Próximos Pasos (Fase 2 - Entrega Domingo)
- [ ] Persistencia de datos local mediante el uso de `localStorage`.
- [ ] Módulo de reinicio completo del estado del formulario (Reset).
- [ ] Modo de análisis de escenarios: Comparativa visual en columnas entre el "Mes actual" y un "Mes ajustado".
- [ ] Exportación de datos al portapapeles mediante la API `navigator.clipboard`.

---

## 🛠️ Tecnologías Utilizadas
* **HTML5:** Marcado semántico para accesibilidad y estructura.
* **CSS3:** Maquetación moderna basada en Flexbox/Grid y animaciones fluidas para las barras de carga.
* **JavaScript (ES6+):** Lógica de control, validación matemática y manipulación interactiva del DOM.
* **Git & GitHub:** Control de versiones distribuido bajo flujo de trabajo colaborativo.

---

## 📋 Arquitectura y Estructura de Archivos
El proyecto mantiene un enfoque minimalista sin dependencias ni empaquetadores externos:

```text
├── index.html          # Estructura ósea y contenedores de la aplicación
├── styles.css          # Estilos globales, diseño de tarjetas y componentes visuales
├── app.js              # Controlador de eventos, validaciones y lógica de renderizado
└── README.md           # Documentación técnica del proyecto
