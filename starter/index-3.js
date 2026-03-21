// ============================================
// PROYECTO SEMANA 03: Calculadora de Estudios de Grabación
// ============================================
// DOMINIO: #10 - Sistema de gestión de estudios de grabación
// APRENDIZ: Sergio Alejandro Cárdenas Rozo
// ============================================

// ============================================
// SECCIÓN 1: Datos del dominio
// ============================================

// Tarifa por hora del estudio
const HOURLY_RATE = 80_000; // $80,000 COP por hora

// Capacidad máxima del estudio
const MAX_CAPACITY = 12; // 12 personas máximo

// Descuento por reserva anticipada (10%)
const EARLY_BOOKING_DISCOUNT = 0.10;

// ============================================
// SECCIÓN 2: Operaciones aritméticas
// ============================================
console.log("=== Operaciones básicas ===");

// Reserva actual: 5 horas
const bookedHours = 5;
const bookingCost = HOURLY_RATE * bookedHours;
console.log("Costo de reserva (5 horas):", bookingCost.toLocaleString(), "COP");

// Asistentes actuales: 8 personas
const currentAttendees = 8;
const availableSeats = MAX_CAPACITY - currentAttendees;
console.log("Asientos disponibles:", availableSeats);

// Ingresos del día (3 reservas de 4 horas)
const dailyReservations = 3;
const hoursPerReservation = 4;
const dailyRevenue = HOURLY_RATE * (dailyReservations * hoursPerReservation);
console.log("Ingresos estimados del día:", dailyRevenue.toLocaleString(), "COP");

// Descuento por reserva anticipada
const discountedBooking = HOURLY_RATE * bookedHours * (1 - EARLY_BOOKING_DISCOUNT);
console.log("Costo con descuento del 10%:", discountedBooking.toLocaleString(), "COP");

console.log("");

// ============================================
// SECCIÓN 3: Asignación compuesta
// ============================================
console.log("=== Asignación compuesta ===");

// Acumulador de ingresos mensuales
let monthlyIncome = 0;

// Semana 1: 3 reservas
monthlyIncome += HOURLY_RATE * 3 * 4;
console.log("Semana 1 acumulado:", monthlyIncome.toLocaleString(), "COP");

// Semana 2: 4 reservas
monthlyIncome += HOURLY_RATE * 4 * 4;
console.log("Semana 2 acumulado:", monthlyIncome.toLocaleString(), "COP");

// Semana 3: 5 reservas
monthlyIncome += HOURLY_RATE * 5 * 4;
console.log("Semana 3 acumulado:", monthlyIncome.toLocaleString(), "COP");

// Semana 4: 3 reservas
monthlyIncome += HOURLY_RATE * 3 * 4;
console.log("Semana 4 acumulado:", monthlyIncome.toLocaleString(), "COP");

// Aplicar bono por eficiencia (+15%)
monthlyIncome *= 1.15;
console.log("Con bono del 15%:", monthlyIncome.toLocaleString(), "COP");

console.log("");

// ============================================
// SECCIÓN 4: Comparación estricta
// ============================================
console.log("=== Validaciones con === ===");

// Verificar si el estudio está a máxima capacidad
const isFull = currentAttendees === MAX_CAPACITY;
console.log("¿Estudio a máxima capacidad?", isFull);

// Verificar si hay disponibilidad
const hasAvailability = currentAttendees < MAX_CAPACITY;
console.log("¿Hay disponibilidad?", hasAvailability);

// Verificar si el descuento aplica (reservas mayores a 3 horas)
const qualifiesForDiscount = bookedHours > 3;
console.log("¿Califica para descuento?", qualifiesForDiscount);

console.log("");

// ============================================
// SECCIÓN 5: Operadores lógicos
// ============================================
console.log("=== Condiciones lógicas ===");

// Cliente frecuente y reserva larga
const isFrequentClient = true;
const isLongBooking = bookedHours >= 4;
const qualifiesForBonus = isFrequentClient && isLongBooking;
console.log("¿Califica para beneficio extra?", qualifiesForBonus);

// Disponibilidad O descuento especial
const hasSpecialDiscount = false;
const canBookToday = hasAvailability || hasSpecialDiscount;
console.log("¿Se puede reservar hoy?", canBookToday);

console.log("");

// ============================================
// SECCIÓN 6: Resumen final
// ============================================
console.log("=== Resumen del Estudio ===");
console.log("Tarifa por hora:    ", HOURLY_RATE.toLocaleString(), "COP");
console.log("Capacidad máxima:   ", MAX_CAPACITY, "personas");
console.log("Ingresos mensuales: ", monthlyIncome.toLocaleString(), "COP");
console.log("Estado actual:      ", hasAvailability ? "Disponible" : "Completo");
console.log("----------------------------------------");