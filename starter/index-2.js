// ============================================
// PROYECTO SEMANA 02: 51 sistema de gestion de estudios de grabacion
// ============================================
//
// 🎯 OBJETIVO: Crear una ficha de datos en consola
//    usando variables, tipos y conversiones.
//
// 📋 DOMINIO: #10 - Sistema de gestión de estudios de grabación
// APRENDIZ: Sergio Alejandro Cárdenas Rozo
//
// ============================================

// ============================================
// SECCIÓN 1: DATOS PRINCIPALES
// ============================================

// TODO: Reemplaza "Mi Dominio" con el nombre de tu dominio
const DOMAIN_NAME = "Sistema de Gestión de Estudios de Grabación";

// TODO: Cambia "Nombre del elemento" por algo de tu dominio
// Ejemplo: Estudio de grabación específico
const itemName = "Studio A - Sala Principal";

// TODO: Agrega una categoría, tipo o descripción corta (string)
// Ejemplo: Tipo de estudio
const itemCategory = "Estudio de Grabación Profesional";

// TODO: Agrega un número relevante a tu dominio (integer o decimal)
// Ejemplo: Tarifa por hora en dólares
const itemQuantity = 80; // $80 USD por hora

// TODO: Agrega un boolean con prefijo semántico (is/has/can/should)
// Ejemplo: ¿Está disponible el estudio?
const isItemAvailable = true; // true = disponible para reservas

// TODO: Declara un valor null que signifique "no asignado aún" en tu dominio
// Ejemplo: Ingeniero de sonido asignado al estudio
const assignedSoundEngineer = null; // null = sin ingeniero asignado aún


// ============================================
// SECCIÓN 2: MOSTRAR FICHA DE DATOS
// ============================================
console.log("===========================");
console.log(`FICHA DE DATOS: ${DOMAIN_NAME}`);
console.log("===========================");
console.log("");

// TODO: Muestra al menos 4 datos del dominio
console.log(`Nombre:          ${itemName}`);
console.log(`Categoría:       ${itemCategory}`);
console.log(`Tarifa por hora: $${itemQuantity} USD`);
console.log(`Disponible:      ${isItemAvailable ? "Sí" : "No"}`);
console.log("");


// ============================================
// SECCIÓN 3: VERIFICACIÓN DE TIPOS CON typeof
// ============================================
console.log("--- Tipos de datos ---");

// TODO: Usa typeof para mostrar el tipo de al menos 3 variables
console.log("typeof itemName:          ", typeof itemName);
console.log("typeof itemCategory:      ", typeof itemCategory);
console.log("typeof itemQuantity:      ", typeof itemQuantity);
console.log("typeof isItemAvailable:   ", typeof isItemAvailable);
console.log("");


// ============================================
// SECCIÓN 4: CONVERSIONES EXPLÍCITAS
// ============================================
console.log("--- Conversiones ---");

// TODO: Realiza al menos UNA conversión explícita
// Convertir el número (tarifa) a string para mostrar con formato especial
const priceAsText = String(itemQuantity);
console.log("Tarifa como texto:     $" + priceAsText + " USD");
console.log("typeof (convertido):   ", typeof priceAsText);

// Conversión adicional: string a número (ejemplo con un valor inventado)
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

// TODO: Muestra el valor null y verifica con === null
console.log("Ingeniero asignado:    ", assignedSoundEngineer);
console.log("typeof null:           ", typeof assignedSoundEngineer);    // "object" ← bug histórico de JS
console.log("¿Es null?:             ", assignedSoundEngineer === null);    // true
console.log("");


// ============================================
// CIERRE
// ============================================
console.log("===========================");
console.log("FIN DE FICHA - STUDIOFLOW");
console.log("===========================");