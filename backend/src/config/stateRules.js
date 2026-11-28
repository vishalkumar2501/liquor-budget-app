/**
 * Indian State-wise Legal Drinking Age and Excise Rules Configuration
 * Reference: State Excise Acts & Regulations
 */

const DRY_STATES = new Set([
  'GUJARAT',
  'GJ',
  'BIHAR',
  'BR',
  'NAGALAND',
  'NL',
  'MIZORAM',
  'MZ'
]);

// Minimum legal drinking ages mapped by normalized state name
const STATE_AGE_MAP = {
  // Age 25: Delhi, Maharashtra, Punjab, Chandigarh
  'DELHI': 25,
  'DL': 25,
  'NATIONAL CAPITAL TERRITORY OF DELHI': 25,
  'NCT OF DELHI': 25,
  'NEW DELHI': 25,
  'MAHARASHTRA': 25,
  'MH': 25,
  'PUNJAB': 25,
  'PB': 25,
  'CHANDIGARH': 25,
  'CH': 25,

  // Age 21: Haryana, UP, Karnataka, Telangana, West Bengal, Tamil Nadu, etc.
  'HARYANA': 21,
  'HR': 21,
  'UTTAR PRADESH': 21,
  'UP': 21,
  'KARNATAKA': 21,
  'KA': 21,
  'TELANGANA': 21,
  'TG': 21,
  'TS': 21,
  'WEST BENGAL': 21,
  'WB': 21,
  'TAMIL NADU': 21,
  'TN': 21,
  'ANDHRA PRADESH': 21,
  'AP': 21,
  'KERALA': 23,
  'KL': 23,
  'MADHYA PRADESH': 21,
  'MP': 21,
  'ODISHA': 21,
  'ORISSA': 21,
  'OD': 21,
  'ASSAM': 21,
  'AS': 21,
  'JHARKHAND': 21,
  'JH': 21,
  'UTTARAKHAND': 21,
  'UK': 21,
  'UA': 21,
  'CHHATTISGARH': 21,
  'CG': 21,

  // Age 18: Goa, Rajasthan, Sikkim, Puducherry, Himachal Pradesh
  'GOA': 18,
  'GA': 18,
  'RAJASTHAN': 18,
  'RJ': 18,
  'HIMACHAL PRADESH': 18,
  'HP': 18,
  'SIKKIM': 18,
  'SK': 18,
  'PUDUCHERRY': 18,
  'PONDICHERRY': 18,
  'PY': 18
};

// Default legal drinking age for unlisted Indian jurisdictions
const DEFAULT_LEGAL_AGE = 21;

/**
 * Normalize state name for robust lookup
 * @param {string} state 
 * @returns {string}
 */
const normalizeState = (state) => {
  if (!state || typeof state !== 'string') return '';
  return state.trim().toUpperCase();
};

/**
 * Check if the state is a dry state where liquor sales and consumption are illegal
 * @param {string} state 
 * @returns {boolean}
 */
const isDryState = (state) => {
  const normalized = normalizeState(state);
  return DRY_STATES.has(normalized);
};

/**
 * Get legal drinking age for a specific state
 * @param {string} state 
 * @returns {number|null} Returns age or null if dry state
 */
const getLegalDrinkingAge = (state) => {
  const normalized = normalizeState(state);
  if (DRY_STATES.has(normalized)) {
    return null;
  }
  return STATE_AGE_MAP[normalized] || DEFAULT_LEGAL_AGE;
};

/**
 * Calculate age in completed years from Date of Birth
 * @param {Date|string} dob 
 * @returns {number}
 */
const calculateAge = (dob) => {
  const birthDate = new Date(dob);
  if (isNaN(birthDate.getTime())) {
    throw new Error('Invalid Date of Birth provided');
  }

  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }

  return age;
};

/**
 * Validate age and legal drinking eligibility based on State and Date of Birth
 * @param {string} state 
 * @param {Date|string} dob 
 * @returns {{ allowed: boolean, age?: number, minAge?: number, isDryState?: boolean, reason?: string }}
 */
const validateDrinkingAge = (state, dob) => {
  const normalized = normalizeState(state);

  if (!normalized) {
    return {
      allowed: false,
      reason: 'State is required for legal excise compliance verification.'
    };
  }

  if (isDryState(normalized)) {
    return {
      allowed: false,
      isDryState: true,
      reason: `Alcohol consumption, purchase, and sale is strictly prohibited by law in ${state} (Dry State under State Excise Law).`
    };
  }

  let age;
  try {
    age = calculateAge(dob);
  } catch (err) {
    return {
      allowed: false,
      reason: 'Please provide a valid Date of Birth (YYYY-MM-DD).'
    };
  }

  if (age < 0 || age > 120) {
    return {
      allowed: false,
      reason: 'Date of Birth must represent a valid human age.'
    };
  }

  const minAge = getLegalDrinkingAge(normalized);

  if (age < minAge) {
    return {
      allowed: false,
      age,
      minAge,
      reason: `Legal drinking age in ${state} is ${minAge} years. You are currently ${age} years old.`
    };
  }

  return {
    allowed: true,
    age,
    minAge
  };
};

module.exports = {
  DRY_STATES: Array.from(DRY_STATES),
  STATE_AGE_MAP,
  DEFAULT_LEGAL_AGE,
  normalizeState,
  isDryState,
  getLegalDrinkingAge,
  calculateAge,
  validateDrinkingAge
};
