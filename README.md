📚 DOCUMENTACIÓN PARA REPOSITORIO SEMANAS 3 Y 4

# 🎵 Proyecto Semanas 3 y 4 - StudioFlow

![JavaScript](https://img.shields.io/badge/JavaScript-ES2023-yellow)
![Node.js](https://img.shields.io/badge/Node.js-18.x-green)
![Status](https://img.shields.io/badge/status-Completado-success)

## 📋 Descripción

Proyectos correspondientes a las **Semanas 3 y 4** del Bootcamp JavaScript ES2023, adaptados al dominio **#10 - Sistema de gestión de estudios de grabación**.

**Autor:** Sergio Alejandro Cárdenas Rozo  
**Dominio:** Sistema de gestión de estudios de grabación  
**Bootcamp:** JavaScript ES2023 - SENA

---

## 📁 Estructura del Proyecto
📦 proyecto-semanas-3-4/
├── 📄 calculadora-estudio.js # Semana 3 - Calculadora
├── 📄 mensajes-estudio.js # Semana 4 - Generador de mensajes
└── 📄 README.md # Documentación


---

# 🧮 SEMANA 3: Calculadora de Estudio

## 🎯 Objetivos

- ✅ Usar operadores aritméticos (+, -, *, /, %, **)
- ✅ Aplicar asignación compuesta (+=, -=, *=, /=)
- ✅ Realizar comparaciones estrictas (===, >, <, >=, <=)
- ✅ Combinar condiciones con operadores lógicos (&&, ||, !)

## 📝 Funcionalidades

| Operación | Descripción | Ejemplo |
|-----------|-------------|---------|
| **Cálculo de reserva** | Multiplica tarifa por horas | `80,000 × 5 = 400,000` |
| **Disponibilidad** | Resta capacidad actual de máxima | `12 - 8 = 4 asientos` |
| **Ingresos diarios** | Suma de reservas del día | `3 reservas × 4 horas = 960,000` |
| **Descuentos** | Aplica porcentaje de descuento | `10% de descuento` |
| **Acumulador mensual** | Suma ingresos por semana | `+=` |
| **Validaciones** | Compara estado del estudio | `===, >, <` |
| **Condiciones lógicas** | Combina estados del estudio | `&&, ||` |


📊 Salida Esperada

=== Operaciones básicas ===
Costo de reserva (5 horas): 400,000 COP
Asientos disponibles: 4
Ingresos estimados del día: 960,000 COP
Costo con descuento del 10%: 360,000 COP

=== Asignación compuesta ===
Semana 1 acumulado: 960,000 COP
Semana 2 acumulado: 2,240,000 COP
Semana 3 acumulado: 3,840,000 COP
Semana 4 acumulado: 4,800,000 COP
Con bono del 15%: 5,520,000 COP

=== Validaciones con === ===
¿Estudio a máxima capacidad? false
¿Hay disponibilidad? true
¿Califica para descuento? true

=== Condiciones lógicas ===
¿Califica para beneficio extra? true
¿Se puede reservar hoy? true

=== Resumen del Estudio ===
Tarifa por hora:     80,000 COP
Capacidad máxima:    12 personas
Ingresos mensuales:  5,520,000 COP
Estado actual:       Disponible

📨 SEMANA 4: Generador de Mensajes
🎯 Objetivos
✅ Limpiar strings con trim()

✅ Transformar strings con toUpperCase(), toLowerCase()

✅ Extraer partes con slice()

✅ Buscar contenido con startsWith(), endsWith(), includes()

✅ Construir mensajes con template literals



📝 Funcionalidades

Método	            Descripción	                     Ejemplo
trim() Elimina espacios al inicio y final	" estudio " → "estudio"
toUpperCase()	Convierte a mayúsculas	"estudio" → "ESTUDIO"
toLowerCase()	Convierte a minúsculas	"ESTUDIO" → "estudio"
slice()	Extrae parte del código	"STD-PRO-001" → "STD-PRO"
startsWith()	Verifica inicio del código	true si empieza con prefijo
endsWith()	Verifica final del código	true si termina con "001"
includes()	Busca palabra en descripción	true si contiene "profesional"
Template literal	Construye ficha con ${}	Mensaje multilínea


📊 Salida Esperada

==================================================
  🎵 STUDIOFLOW - GESTIÓN DE ESTUDIOS DE GRABACIÓN — FICHA DEL ESTUDIO
==================================================
Nombre:      ESTUDIO PROFESIONAL A
Categoría:   Estudio de Grabación
Código:      STD-PRO-001
Prefijo:     STD-PRO
Tarifa:      $80,000 COP/hora
Estado:      ✅ Disponible

--------------------------------------------------
Descripción:
Estudio equipado con consola analógica SSL, micrófonos Neumann y monitores Adam Audio. Ideal para grabaciones profesionales.
==================================================

--- Validaciones ---
¿Código empieza con 'STD-PRO'?: ✅ Sí
¿Descripción contiene 'profesional'?: ✅ Sí
¿Código termina con '001'?: ✅ Sí

--- Notificación ---
🎙️ Nuevo estudio disponible: estudio profesional A (STD-PRO-001) - Tarifa: $80,000 COP/hora

🛠️ Tecnologías
Tecnología	Versión	Propósito
JavaScript	ES2023	Lógica de programación
Node.js	18.x	Entorno de ejecución