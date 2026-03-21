// ============================================
// PROYECTO SEMANA 04: Generador de Mensajes - Estudios de Grabación
// ============================================
// DOMINIO: #10 - Sistema de gestión de estudios de grabación
// APRENDIZ: Sergio Alejandro Cárdenas Rozo
// ============================================

// ============================================
// SECCIÓN 1: Datos del dominio
// ============================================

const DOMAIN_NAME = "StudioFlow - Gestión de Estudios de Grabación";

const rawEntityName = "  estudio profesional A  ";

const entityCategory = "Estudio de Grabación";

const entityCode = "STD-PRO-001";

const entityDescription = "Estudio equipado con consola analógica SSL, micrófonos Neumann y monitores Adam Audio. Ideal para grabaciones profesionales.";

const mainValue = 80000; // $80,000 COP por hora

const isActive = true;


// ============================================
// SECCIÓN 2: Transformaciones de string
// ============================================

const entityName = rawEntityName.trim();

const entityNameUpper = entityName.toUpperCase();

const entityNameLower = entityName.toLowerCase();

const codePrefix = entityCode.slice(0, 7); // STD-PRO


// ============================================
// SECCIÓN 3: Validaciones con búsqueda
// ============================================

const hasValidPrefix = entityCode.startsWith(codePrefix);

const descriptionIsRelevant = entityDescription.includes("profesional");

const hasValidSuffix = entityCode.endsWith("001");


// ============================================
// SECCIÓN 4: Generación de la ficha principal
// ============================================

const separator = "=".repeat(50);
const subSeparator = "-".repeat(50);

const mainCard = `
${separator}
  🎵 ${DOMAIN_NAME.toUpperCase()} — FICHA DEL ESTUDIO
${separator}
Nombre:      ${entityNameUpper}
Categoría:   ${entityCategory}
Código:      ${entityCode}
Prefijo:     ${codePrefix}
Tarifa:      $${mainValue.toLocaleString()} COP/hora
Estado:      ${isActive ? "✅ Disponible" : "⛔ En mantención"}

${subSeparator}
Descripción:
${entityDescription}
${separator}
`;

console.log(mainCard);


// ============================================
// SECCIÓN 5: Validaciones
// ============================================

console.log("--- Validaciones ---");
console.log(`¿Código empieza con '${codePrefix}'?: ${hasValidPrefix ? "✅ Sí" : "❌ No"}`);
console.log(`¿Descripción contiene 'profesional'?: ${descriptionIsRelevant ? "✅ Sí" : "❌ No"}`);
console.log(`¿Código termina con '001'?: ${hasValidSuffix ? "✅ Sí" : "❌ No"}`);
console.log("");


// ============================================
// SECCIÓN 6: Mensaje de notificación corto
// ============================================

console.log("--- Notificación ---");

const notification = `🎙️ Nuevo estudio disponible: ${entityName} (${entityCode}) - Tarifa: $${mainValue.toLocaleString()} COP/hora`;

console.log(notification);
console.log("");