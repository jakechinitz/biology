/**
 * Physical constants and standard biological values, defined once so every
 * topic and problem uses the same numbers. SI units unless the name says otherwise.
 * Constants: CODATA 2018 exact SI values (https://physics.nist.gov/cuu/Constants/).
 */
export const BOLTZMANN = 1.380649e-23 // J/K
export const AVOGADRO = 6.02214076e23 // 1/mol
export const ELEMENTARY_CHARGE = 1.602176634e-19 // C
export const PLANCK = 6.62607015e-34 // J·s
export const SPEED_OF_LIGHT = 299792458 // m/s
export const GAS_CONSTANT = BOLTZMANN * AVOGADRO // J/(mol·K), 8.314
export const FARADAY = ELEMENTARY_CHARGE * AVOGADRO // C/mol, 96485
export const VACUUM_PERMITTIVITY = 8.8541878128e-12 // F/m

/** Body temperature, 37 °C. */
export const BODY_TEMPERATURE = 310.15 // K
/** Room temperature, 25 °C. */
export const ROOM_TEMPERATURE = 298.15 // K

/** Thermal energy kT at a temperature, in joules. */
export const kT = (kelvin = BODY_TEMPERATURE) => BOLTZMANN * kelvin
/** kT in piconewton-nanometres (1 pN·nm = 1e-21 J): about 4.3 at 37 °C. */
export const kT_pNnm = (kelvin = BODY_TEMPERATURE) => kT(kelvin) / 1e-21
/** kT/e in millivolts: about 26.7 mV at 37 °C. */
export const thermalVoltage_mV = (kelvin = BODY_TEMPERATURE) => (kT(kelvin) / ELEMENTARY_CHARGE) * 1000

/** Viscosity of water at 37 °C, about 0.69 mPa·s; 1.0 mPa·s is the usual round value near 20 °C. */
export const WATER_VISCOSITY_37C = 0.69e-3 // Pa·s
/** Relative permittivity of water: 80 at 20 °C, the conventional round value (about 74 at 37 °C). */
export const WATER_DIELECTRIC = 80
