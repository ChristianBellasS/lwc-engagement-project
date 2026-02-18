# README – Solución Engagement (Salesforce Lightning)

## 1. Qué se creó, supuestos y cómo probar (#3–#8)

### Qué se creó
Se implementó una solución en Salesforce Lightning que incluye:
- Objeto personalizado **Engagement** con campos personalizados y relaciones.
- Lightning Record Page personalizada (Highlights, Related Lists, Activity Timeline y LWC).
- Actividades habilitadas (Call, Email, Event).
- Record-Triggered Flow.
- List Views.
- Un Reporte con gráfico.
- Un Lightning Web Component (LWC) con clase Apex de soporte.

### Supuestos
- Un Engagement pertenece a una Cuenta.
- Cuando Status = “Completed”, el proceso finaliza.
- Budget representa el valor económico del Engagement.
- Los usuarios gestionan sus propios Engagements abiertos.

---

## Cómo probar cada elemento

### #3 Actividades
Ruta: App Ventas → Engagements → Abrir registro  
- Log a Call → Guardar  
- Enviar Email  
- Crear Event  
Resultado: Aparecen en Activity Timeline.

### #4 Lightning Record Page + Tab
Ruta: App Ventas → Engagements → Abrir registro  
Verificar:
- Página personalizada activa
- LWC visible
- Related Lists y Activities visibles

### #5 Flow
Ruta: Setup → Flows → Flujo Test 
Prueba:
- Cambiar Status a “Completed”
- Guardar
Resultado: Se actualiza automáticamente End Date.

### #6 LWC + Apex
Ruta LWC:
Setup → Lightning Web Components → engagementSummary

Ruta Apex:
Setup → Apex Classes → EngagementSummaryController	

Verificar que el componente se muestre en la página del registro.

### #7 Reporte + Gráfico
Ruta:
App → Reports → Engagements by Account

Verificar gráfico Donut agrupado por Account y suma de Budget.

### #8 List Views
Ruta:
App Ventas → Engagements

- My Open Engagements (Status ≠ Completed, Owner = Me)
- Q Engagements by Account (Created Date = THIS QUARTER)

Verificar gráfico Donut en la segunda vista.

---

## 2. Rutas a LWC y Apex

LWC:
Setup → Lightning Web Components → engagementSummary

Apex:
Setup → Apex Classes → EngagementSummaryController

---

## 3. Nombres solicitados

List Views:
- My Open Engagements
- Q Engagements by Account

Reporte:
- Engagements by Account
