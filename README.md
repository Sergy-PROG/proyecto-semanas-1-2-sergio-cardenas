📚 README.md - Semanas 1 y 2
# 🎵 Proyecto Bootcamp JavaScript - Semanas 1 y 2

![JavaScript](https://img.shields.io/badge/JavaScript-ES2023-yellow)
![Node.js](https://img.shields.io/badge/Node.js-18.x-green)
![Status](https://img.shields.io/badge/status-Completado-success)
![License](https://img.shields.io/badge/license-MIT-blue)

## 📋 Descripción General

Este repositorio contiene los proyectos correspondientes a las **Semanas 1 y 2** del Bootcamp JavaScript ES2023. Ambos proyectos están adaptados al dominio #10: **Sistema de gestión de estudios de grabación**.

**Autor:** Sergio Alejandro Cárdenas Rozo  
**Dominio:** #10 - Sistema de gestión de estudios de grabación  
**Bootcamp:** JavaScript ES2023 - SENA

---

## 📁 Estructura del Proyecto
📦 bootcamp-semanas-1-2
├── 📁 starter/
│ ├── 📄 index-1.js # Semana 1 - Ficha de presentación
│ └── 📄 index-2.js # Semana 2 - Ficha de datos
└── 📄 README.md # Documentación

---

# 🗓️ SEMANA 1: ¿Qué es programar? Mi primer JavaScript

## 🎯 Objetivos de Aprendizaje

- ✅ Comprender qué es la programación
- ✅ Escribir el primer script en JavaScript
- ✅ Usar `console.log()` para mostrar información
- ✅ Trabajar con strings, numbers y booleans
- ✅ Realizar operaciones aritméticas básicas

## 📝 Descripción

Creación de una ficha de presentación en consola que muestra información básica sobre un estudio de grabación, incluyendo nombre, código, categoría, estado, valores numéricos y booleanos.

## 💻 Código Principal

```javascript
// script.js - Semana 1

console.log('=========================================');
console.log('    STUDIOFLOW - FICHA #STD-001');
console.log('=========================================');
console.log('');

console.log('INFORMACIÓN GENERAL');
console.log('--------------------');
console.log('Nombre:          Estudio A - Sala Principal');
console.log('Código:          STD-A-001');
console.log('Categoría:       Estudio de Grabación Profesional');
console.log('Estado:          Disponible para reservas');
console.log('');

console.log('DETALLES');
console.log('--------------------');
console.log('Valor principal:    80');
console.log('Valor calculado:    ', 80 * 4);
console.log('Estado booleano 1:  true');
console.log('Estado booleano 2:  false');
console.log('');

console.log('RESUMEN DEL DOMINIO');
console.log('--------------------');
console.log('Dominio:          Sistema de gestión de estudios de grabación');
console.log('Entidad:          estudio de grabación');
console.log('Total registros:  12');
console.log('');

console.log('=========================================');
console.log('  🎵 ¡Gestiona tu música con StudioFlow!');
console.log('=========================================');

🚀 Ejecución

node starter/index-1.js

📊 Salida Esperada

=========================================
    STUDIOFLOW - FICHA #STD-001
=========================================

INFORMACIÓN GENERAL
--------------------
Nombre:          Estudio A - Sala Principal
Código:          STD-A-001
Categoría:       Estudio de Grabación Profesional
Estado:          Disponible para reservas

DETALLES
--------------------
Valor principal:    80
Valor calculado:    320
Estado booleano 1:  true
Estado booleano 2:  false

RESUMEN DEL DOMINIO
--------------------
Dominio:          Sistema de gestión de estudios de grabación
Entidad:          estudio de grabación
Total registros:  12

=========================================
  🎵 ¡Gestiona tu música con StudioFlow!
=========================================

🗓️ SEMANA 2: Variables, Tipos y Conversiones
🎯 Objetivos de Aprendizaje
✅ Declarar variables con const

✅ Utilizar diferentes tipos de datos

✅ Mostrar información con template literals

✅ Verificar tipos con typeof

✅ Realizar conversiones explícitas

✅ Trabajar con valores null

✅ Aplicar operador ternario

📝 Descripción
Creación de una ficha de datos en consola que utiliza variables, tipos de datos (string, number, boolean, null), conversiones explícitas y verificación de tipos para representar información de un estudio de grabación.

💻 Código Principal
// script-semana-2.js

// ============================================
// SECCIÓN 1: DATOS PRINCIPALES
// ============================================

const DOMAIN_NAME = "Sistema de Gestión de Estudios de Grabación";
const itemName = "Studio A - Sala Principal";
const itemCategory = "Estudio de Grabación Profesional";
const itemQuantity = 80; // $80 USD por hora
const isItemAvailable = true;
const assignedSoundEngineer = null;

// ============================================
// SECCIÓN 2: MOSTRAR FICHA DE DATOS
// ============================================
console.log("===========================");
console.log(`FICHA DE DATOS: ${DOMAIN_NAME}`);
console.log("===========================");
console.log("");

console.log(`Nombre:          ${itemName}`);
console.log(`Categoría:       ${itemCategory}`);
console.log(`Tarifa por hora: $${itemQuantity} USD`);
console.log(`Disponible:      ${isItemAvailable ? "Sí" : "No"}`);
console.log("");

// ============================================
// SECCIÓN 3: VERIFICACIÓN DE TIPOS
// ============================================
console.log("--- Tipos de datos ---");
console.log("typeof itemName:          ", typeof itemName);
console.log("typeof itemCategory:      ", typeof itemCategory);
console.log("typeof itemQuantity:      ", typeof itemQuantity);
console.log("typeof isItemAvailable:   ", typeof isItemAvailable);
console.log("");

// ============================================
// SECCIÓN 4: CONVERSIONES EXPLÍCITAS
// ============================================
console.log("--- Conversiones ---");

const priceAsText = String(itemQuantity);
console.log("Tarifa como texto:     $" + priceAsText + " USD");
console.log("typeof (convertido):   ", typeof priceAsText);

const hoursText = "4";
const hoursNumber = Number(hoursText);
const totalPrice = itemQuantity * hoursNumber;
console.log(`Costo por 4 horas:     $${totalPrice} USD`);
console.log("typeof hoursNumber:    ", typeof hoursNumber);
console.log("");

// ============================================
// SECCIÓN 5: VALOR NULL
// ============================================
console.log("--- Valor nulo ---");
console.log("Ingeniero asignado:    ", assignedSoundEngineer);
console.log("typeof null:           ", typeof assignedSoundEngineer);
console.log("¿Es null?:             ", assignedSoundEngineer === null);
console.log("");

// ============================================
// CIERRE
// ============================================
console.log("===========================");
console.log("FIN DE FICHA - STUDIOFLOW");
console.log("===========================");

🚀 Ejecución

node starter/index-2.js

📊 Salida Esperada
===========================
FICHA DE DATOS: Sistema de Gestión de Estudios de Grabación
===========================

Nombre:          Studio A - Sala Principal
Categoría:       Estudio de Grabación Profesional
Tarifa por hora: $80 USD
Disponible:      Sí

--- Tipos de datos ---
typeof itemName:           string
typeof itemCategory:       string
typeof itemQuantity:       number
typeof isItemAvailable:    boolean

--- Conversiones ---
Tarifa como texto:     $80 USD
typeof (convertido):    string
Costo por 4 horas:     $320 USD
typeof hoursNumber:     number

--- Valor nulo ---
Ingeniero asignado:     null
typeof null:            object
¿Es null?:              true

===========================
FIN DE FICHA - STUDIOFLOW
===========================

🛠️ Tecnologías Utilizadas
Tecnología	Versión	Propósito
JavaScript	ES2023	Lógica de programación
Node.js	18.x	Entorno de ejecución
Git	2.x	Control de versiones
📚 Conceptos Aprendidos
Semana 1
console.log() - Mostrar información en consola

Strings - Texto entre comillas

Numbers - Valores numéricos enteros y decimales

Booleans - true / false

Operaciones aritméticas - Suma, resta, multiplicación, división

Semana 2
Variables con const - Valores que no cambian

Template literals - Strings con ${} para insertar variables

typeof - Verificar tipo de dato

Conversiones explícitas - String() y Number()

null - Valor intencionalmente vacío

Operador ternario - condición ? valorTrue : valorFalse

Bug histórico - typeof null === "object"

