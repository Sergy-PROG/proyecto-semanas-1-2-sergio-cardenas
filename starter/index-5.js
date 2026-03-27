// ============================================
// PROYECTO SEMANA 05: Clasificador - Estudio de Grabación
// Condicionales — if/else, ternario, switch, ??, ?.
// ============================================
// DOMINIO: Sistema de gestión de estudios de grabación
// APRENDIZ: Sergio Alejandro Cárdenas Rozo
// ============================================

// ============================================
// SECCIÓN 1: Datos del elemento de tu dominio
// ============================================

const elementName = "Studio A - Sala Principal";
const elementStatus = "active";
const elementValue = 80000; // tarifa por hora en COP
const elementType = "grabacion";
const elementInfo = {
  capacity: 8,
  equipment: "Consola SSL, micrófonos Neumann",
  soundEngineer: "Carlos Pérez",
  hasIsolationBooth: true
};

// ============================================
// SECCIÓN 2: Clasificación con if / else if / else
// ============================================

let classification;
if (elementValue >= 150000) {
  classification = " Estudio Premium - Alta gama";
} else if (elementValue >= 80000) {
  classification = " Estudio Profesional - Alta demanda";
} else if (elementValue >= 40000) {
  classification = " Estudio Estándar - Calidad media";
} else {
  classification = " Estudio Básico - Para principiantes";
}

// ============================================
// SECCIÓN 3: Estado binario con operador ternario
// ============================================

const statusLabel = elementStatus === "active" ? " Disponible para reservas" : "⛔ En mantenimiento";

// ============================================
// SECCIÓN 4: Tipo con switch
// ============================================

let typeLabel;
switch (elementType) {
  case "grabacion":
    typeLabel = " Estudio de Grabación - Grabación profesional";
    break;
  case "mezcla":
    typeLabel = " Estudio de Mezcla - Post producción";
    break;
  case "masterizacion":
    typeLabel = " Estudio de Masterización - Audio final";
    break;
  case "ensayo":
    typeLabel = " Estudio de Ensayo - Práctica musical";
    break;
  default:
    typeLabel = " Tipo de estudio no especificado";
}

// ============================================
// SECCIÓN 5: Valor por defecto con ??
// ============================================

const displayName = elementName ?? "Estudio sin nombre";
const infoDetail = elementInfo?.detail ?? "Sin información adicional del estudio";

// ============================================
// SECCIÓN 6: Acceso seguro con ?.
// ============================================

const studioCapacity = elementInfo?.capacity ?? "Capacidad no especificada";
const studioEquipment = elementInfo?.equipment ?? "Equipamiento no especificado";

// ============================================
// SECCIÓN 7: Ficha de salida
// ============================================

console.log("=".repeat(50));
console.log("🎵 FICHA DE CLASIFICACIÓN - ESTUDIO DE GRABACIÓN");
console.log("=".repeat(50));
console.log(`Estudio:       ${displayName}`);
console.log(`Estado:        ${statusLabel}`);
console.log(`Clasificación: ${classification}`);
console.log(`Tipo:          ${typeLabel}`);
console.log(`Tarifa:        $${elementValue.toLocaleString()} COP/hora`);
console.log(`Capacidad:     ${studioCapacity} personas`);
console.log(`Equipamiento:  ${studioEquipment}`);
console.log(`Detalle:       ${infoDetail}`);
console.log("=".repeat(50));