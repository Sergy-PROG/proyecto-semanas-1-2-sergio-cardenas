// ============================================
// PROYECTO SEMANA 07 — Librería de Funciones
// Dominio: Sistema de gestión de estudios de grabación
// ============================================
// APRENDIZ: Sergio Alejandro Cárdenas Rozo
// ============================================

"use strict";

// ============================================
// SECCIÓN 1: Constantes y datos del dominio
// ============================================

const TAX_RATE = 0.19; // IVA 19%
const CURRENCY = "COP";
const DOMAIN_NAME = "StudioFlow - Gestión de Estudios";
const VALUE_LABEL = "tarifa";

const studios = [
  { id: 1, name: "Studio A - Grabación", category: "grabacion", price: 120000, capacity: 8, available: true, engineer: "Carlos" },
  { id: 2, name: "Studio B - Mezcla", category: "mezcla", price: 85000, capacity: 4, available: true, engineer: "Ana" },
  { id: 3, name: "Studio C - Masterización", category: "masterizacion", price: 150000, capacity: 3, available: false, engineer: null },
  { id: 4, name: "Sala de Ensayo 1", category: "ensayo", price: 45000, capacity: 10, available: true, engineer: "Luis" },
  { id: 5, name: "Studio D - Producción", category: "grabacion", price: 95000, capacity: 6, available: true, engineer: "Marta" },
  { id: 6, name: "Sala de Ensayo 2", category: "ensayo", price: 40000, capacity: 12, available: false, engineer: null }
];

// ============================================
// SECCIÓN 2: Función de formato
// ============================================

const formatStudio = (studio) => {
  const estado = studio.available ? " Disponible" : " En mantención";
  const engineerName = studio.engineer ?? "Sin ingeniero asignado";
  return ` ${studio.name} [${studio.category}] — $${studio.price.toLocaleString()} COP/hora — Capacidad: ${studio.capacity} personas — ${estado} — Ingeniero: ${engineerName}`;
};

// ============================================
// SECCIÓN 3: Función de cálculo (pura)
// ============================================

const calculateReservationTotal = (price, hours = 1, discountPct = 0) => {
  const subtotal = price * hours;
  const discount = subtotal * (discountPct / 100);
  const subtotalWithDiscount = subtotal - discount;
  const tax = subtotalWithDiscount * TAX_RATE;
  return +(subtotalWithDiscount + tax).toFixed(0);
};

// ============================================
// SECCIÓN 4: Función de validación
// ============================================

const isAvailable = (studio) => {
  return studio.available === true;
};

// ============================================
// SECCIÓN 5: Función con parámetro por defecto
// ============================================

const formatPrice = (price, currency = CURRENCY, includeTax = false) => {
  if (includeTax) {
    const priceWithTax = price * (1 + TAX_RATE);
    return `${currency} $${priceWithTax.toFixed(0).toLocaleString()}`;
  }
  return `${currency} $${price.toLocaleString()}`;
};

// ============================================
// SECCIÓN 6: Reporte usando las funciones
// ============================================

console.log(`\n${"═".repeat(55)}`);
console.log(`    REPORTE — ${DOMAIN_NAME}`);
console.log(`${"═".repeat(55)}`);

if (studios.length === 0) {
  console.log("\n No hay estudios. Agrega datos en la Sección 1.");
} else {
  // --- Listado ---
  console.log("\n Catálogo de Estudios:");
  let lineNumber = 1;
  for (const studio of studios) {
    console.log(`  ${lineNumber}. ${formatStudio(studio)}`);
    lineNumber++;
  }

  // --- Validación ---
  let availableCount = 0;
  for (const studio of studios) {
    if (isAvailable(studio)) {
      availableCount++;
    }
  }
  console.log(`\n Estudios disponibles: ${availableCount} / ${studios.length}`);

  // --- Cálculo de reserva de ejemplo ---
  const exampleStudio = studios[0];
  const reservationCost = calculateReservationTotal(exampleStudio.price, 4, 10);
  console.log(`\n Ejemplo: 4 horas en "${exampleStudio.name}" con 10% descuento + IVA = ${formatPrice(reservationCost)}`);

  // --- Estudio más caro ---
  let mostExpensive = studios.reduce((max, s) => s.price > max.price ? s : max, studios[0]);
  console.log(`\n Estudio más caro: ${mostExpensive.name} — ${formatPrice(mostExpensive.price)}/hora`);

  // --- Capacidad total ---
  let totalCapacity = 0;
  for (const studio of studios) {
    totalCapacity += studio.capacity;
  }
  console.log(`\n Capacidad total de todos los estudios: ${totalCapacity} personas`);
}

console.log(`\n${"═".repeat(55)}\n`);