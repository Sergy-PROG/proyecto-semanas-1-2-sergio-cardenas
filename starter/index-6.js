// ============================================
// PROYECTO SEMANA 06: Reporte con Bucles
// Dominio: Sistema de gestión de estudios de grabación
// ============================================
// APRENDIZ: Sergio Alejandro Cárdenas Rozo
// ============================================

// ============================================
// SECCIÓN 1: Datos del dominio
// ============================================

const studios = [
  { name: "Studio A - Grabación", category: "grabacion", price: 120000, available: true, capacity: 8 },
  { name: "Studio B - Mezcla", category: "mezcla", price: 85000, available: true, capacity: 4 },
  { name: "Studio C - Masterización", category: "masterizacion", price: 150000, available: false, capacity: 3 },
  { name: "Sala de Ensayo 1", category: "ensayo", price: 45000, available: true, capacity: 10 },
  { name: "Studio D - Producción", category: "grabacion", price: 95000, available: true, capacity: 6 },
  { name: "Sala de Ensayo 2", category: "ensayo", price: 40000, available: false, capacity: 12 },
  { name: "Studio E - Mix Master", category: "mezcla", price: 110000, available: true, capacity: 5 }
];

const categories = ["grabacion", "mezcla", "masterizacion", "ensayo"];

const valueLabel = "tarifa (COP/hora)";

// ============================================
// SECCIÓN 2: Listado completo con for...of
// ============================================
console.log("=== LISTADO COMPLETO DE ESTUDIOS ===");

let lineNumber = 0;
for (const studio of studios) {
  lineNumber++;
  const estado = studio.available ? " Disponible" : " En mantención";
  console.log(`${lineNumber}. ${studio.name} — ${studio.category} — ${valueLabel}: $${studio.price.toLocaleString()} — Capacidad: ${studio.capacity} personas — ${estado}`);
}

console.log("");

// ============================================
// SECCIÓN 3: Contadores por categoría
// ============================================
console.log("=== CONTEO POR CATEGORÍA ===");

for (const category of categories) {
  let count = 0;
  for (const studio of studios) {
    if (studio.category === category) {
      count++;
    }
  }
  console.log(`${category}: ${count} estudio(s)`);
}

console.log("");

// ============================================
// SECCIÓN 4: Totales y promedio (acumulador)
// ============================================
console.log("=== ESTADÍSTICAS DE TARIFAS ===");

let totalPrice = 0;
for (const studio of studios) {
  totalPrice += studio.price;
}

const averagePrice = studios.length > 0 ? totalPrice / studios.length : 0;

console.log(`Total ${valueLabel}: $${totalPrice.toLocaleString()} COP`);
console.log(`Promedio ${valueLabel}: $${averagePrice.toFixed(0).toLocaleString()} COP`);

console.log("");

// ============================================
// SECCIÓN 5: Máximo y mínimo
// ============================================
console.log("=== ESTUDIO MÁS CARO Y MÁS ECONÓMICO ===");

let maxStudio = studios[0] ?? null;
let minStudio = studios[0] ?? null;

if (studios.length > 0) {
  for (const studio of studios) {
    if (studio.price > maxStudio.price) {
      maxStudio = studio;
    }
    if (studio.price < minStudio.price) {
      minStudio = studio;
    }
  }

  console.log(` Más caro: ${maxStudio.name} ($${maxStudio.price.toLocaleString()} COP/hora)`);
  console.log(` Más económico: ${minStudio.name} ($${minStudio.price.toLocaleString()} COP/hora)`);
}

console.log("");

// ============================================
// SECCIÓN 6: Reporte numerado con for clásico
// ============================================
console.log("=== REPORTE DETALLADO (vs promedio) ===");

for (let i = 0; i < studios.length; i++) {
  const studio = studios[i];
  const comparison = studio.price > averagePrice ? " Sobre el promedio" : " Bajo el promedio";
  console.log(`${i + 1}. ${studio.name} — ${comparison}`);
}

console.log("");
console.log("=== FIN DEL REPORTE DE ESTUDIOS ===");