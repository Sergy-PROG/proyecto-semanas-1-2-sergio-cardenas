// ============================================
// SEMANA 08 — PROYECTO: Gestión de Inventario de Estudios
// ============================================
// DOMINIO: Sistema de gestión de estudios de grabación
// APRENDIZ: Sergio Alejandro Cárdenas Rozo
// ============================================

const DOMAIN_NAME = "StudioFlow - Inventario de Estudios";
const VALUE_LABEL = "estudios";

// ============================================
// 1. ARRAY INICIAL — Inventario de estudios
// ============================================

const items = [
  { id: 1, name: "Studio A - Grabación", category: "grabacion", price: 120000, capacity: 8, available: true, equipment: "SSL Console, Neumann mics", engineer: "Carlos" },
  { id: 2, name: "Studio B - Mezcla", category: "mezcla", price: 85000, capacity: 4, available: true, equipment: "Genelec monitors, Pro Tools", engineer: "Ana" },
  { id: 3, name: "Studio C - Masterización", category: "masterizacion", price: 150000, capacity: 3, available: false, equipment: "Lynx converters, analog gear", engineer: null },
  { id: 4, name: "Sala de Ensayo 1", category: "ensayo", price: 45000, capacity: 10, available: true, equipment: "PA system, drums", engineer: "Luis" },
  { id: 5, name: "Studio D - Producción", category: "grabacion", price: 95000, capacity: 6, available: true, equipment: "API console, vintage mics", engineer: "Marta" }
];

// ============================================
// 2. FUNCIONES DE GESTIÓN
// ============================================

const addItem = (newItem) => {
  items.push(newItem);
  console.log(` Estudio agregado: ${newItem.name} ($${newItem.price.toLocaleString()} COP/hora)`);
};

const removeLastItem = () => {
  const removed = items.pop();
  if (removed) {
    console.log(` Eliminado último estudio: ${removed.name}`);
    return removed;
  }
  console.log(" No hay estudios para eliminar");
  return null;
};

const addPriorityItem = (priorityItem) => {
  items.unshift(priorityItem);
  console.log(` Estudio prioritario agregado: ${priorityItem.name}`);
};

const removeByIndex = (index) => {
  if (index >= 0 && index < items.length) {
    const removed = items.splice(index, 1)[0];
    console.log(` Eliminado estudio en posición ${index}: ${removed.name}`);
  } else {
    console.log(` Índice ${index} inválido`);
  }
};

const getActiveItems = () => {
  return items.filter(item => item.available === true);
};

const findByName = (name) => {
  return items.find(item => item.name.toLowerCase() === name.toLowerCase());
};

const formatItem = (item) => {
  const estado = item.available ? " Disponible" : " En mantención";
  const engineerName = item.engineer ?? "Sin ingeniero";
  return `[${item.id}] ${item.name} — ${item.category} — $${item.price.toLocaleString()} COP/hora — Capacidad: ${item.capacity} personas — ${estado} — Ingeniero: ${engineerName} — Equipo: ${item.equipment.substring(0, 30)}...`;
};

// ============================================
// 3. REPORTE
// ============================================

console.log(`\n${"=".repeat(60)}`);
console.log(` GESTIÓN DE ${DOMAIN_NAME}`);
console.log(`${"=".repeat(60)}\n`);

// Estado inicial
console.log(` Inventario inicial (${items.length} ${VALUE_LABEL}):`);
items.forEach((item) => {
  console.log(`  ${formatItem(item)}`);
});

console.log("\n--- Operaciones de mutación ---\n");

// Agregar nuevo estudio
addItem({ id: 6, name: "Studio E - Mix Master", category: "mezcla", price: 110000, capacity: 5, available: true, equipment: "SSL 4000, Adam monitors", engineer: "Sergio" });

// Agregar estudio prioritario
addPriorityItem({ id: 0, name: "Sala VIP - Grabación Exclusiva", category: "grabacion", price: 200000, capacity: 2, available: true, equipment: "Neve console, vintage mics", engineer: "Premium" });

// Eliminar estudio por índice
removeByIndex(3);

// Eliminar último estudio
removeLastItem();

console.log("\n--- Inventario después de mutaciones ---\n");
items.forEach((item) => {
  console.log(`  ${formatItem(item)}`);
});

console.log("\n--- Búsqueda y filtrado ---\n");

// Buscar estudio por nombre
const searchResult = findByName("Studio A - Grabación");
if (searchResult) {
  console.log(` Búsqueda encontrada: ${formatItem(searchResult)}`);
} else {
  console.log(" Estudio no encontrado");
}

// Estudios disponibles
const activeStudios = getActiveItems();
console.log(`\n Estudios disponibles: ${activeStudios.length} / ${items.length}`);

// Snapshot inmutable con spread
console.log("\n--- Snapshot inmutable (copia) ---");
const snapshot = [...items];
const newStudio = { id: 99, name: "Nuevo Estudio Experimental", category: "grabacion", price: 75000, capacity: 4, available: true, equipment: "Digital console", engineer: "Experimental" };
const extendedSnapshot = [...snapshot, newStudio];
console.log(`Snapshot original: ${snapshot.length} estudios`);
console.log(`Snapshot extendido: ${extendedSnapshot.length} estudios (sin modificar original)`);

console.log("\n--- Transformación con map ---\n");

// Array solo con nombres
const studioNames = items.map(item => item.name);
console.log(" Nombres de estudios:");
studioNames.forEach(name => console.log(`   - ${name}`));

// Array con tarifas con descuento del 10%
const discountedPrices = items.map(item => ({
  name: item.name,
  originalPrice: item.price,
  discountedPrice: item.price * 0.90
}));
console.log("\n Tarifas con 10% de descuento:");
discountedPrices.forEach(p => {
  console.log(`   - ${p.name}: $${p.originalPrice.toLocaleString()} → $${p.discountedPrice.toLocaleString()} COP/hora`);
});

console.log("\n--- Resumen final ---\n");
console.log(`Total en inventario: ${items.length} ${VALUE_LABEL}`);
const activeCount = getActiveItems().length;
console.log(`Disponibles: ${activeCount} | En mantención: ${items.length - activeCount}`);

// Capacidad total
const totalCapacity = items.reduce((sum, item) => sum + (item.capacity || 0), 0);
console.log(` Capacidad total: ${totalCapacity} personas`);

console.log(`\n${"=".repeat(60)}`);
console.log(" Reporte completado - StudioFlow");
console.log(`${"=".repeat(60)}\n`);