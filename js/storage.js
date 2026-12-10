const KEYS = {
  FAVS: 'icu_abx_favs_v1',
  RECENT: 'icu_abx_recent_v1',
  NOTES: 'icu_abx_notes_v1',
  THEME: 'icu_abx_theme_v1',
  PATIENT: 'icu_abx_patient_v1'
};

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota errors in private browsing
  }
}

export function getFavorites() {
  return readJSON(KEYS.FAVS, []);
}

export function toggleFavorite(drugId) {
  const favs = getFavorites();
  const idx = favs.indexOf(drugId);
  if (idx >= 0) {
    favs.splice(idx, 1);
  } else {
    favs.unshift(drugId);
  }
  writeJSON(KEYS.FAVS, favs);
  return favs;
}

export function getRecent() {
  return readJSON(KEYS.RECENT, []);
}

export function addRecent(drugId) {
  const recent = getRecent().filter((id) => id !== drugId);
  recent.unshift(drugId);
  const trimmed = recent.slice(0, 8);
  writeJSON(KEYS.RECENT, trimmed);
  return trimmed;
}

export function getAllNotes() {
  return readJSON(KEYS.NOTES, {});
}

export function getDrugNote(drugId) {
  const notes = getAllNotes();
  return notes[drugId] || '';
}

export function saveDrugNote(drugId, text) {
  const notes = getAllNotes();
  const trimmed = text.trim();
  if (trimmed) {
    notes[drugId] = trimmed;
  } else {
    delete notes[drugId];
  }
  writeJSON(KEYS.NOTES, notes);
  return notes;
}

export function getTheme() {
  return localStorage.getItem(KEYS.THEME) || 'auto';
}

export function setTheme(mode) {
  localStorage.setItem(KEYS.THEME, mode);
}

export function getPatientState() {
  return readJSON(KEYS.PATIENT, {
    renalKey: 'normal',
    hepaticKey: 'normal',
    crclValue: null,
    childScore: null
  });
}

export function savePatientState(state) {
  writeJSON(KEYS.PATIENT, state);
}

export function exportUserData() {
  return JSON.stringify(
    {
      version: 1,
      exportedAt: new Date().toISOString(),
      favorites: getFavorites(),
      notes: getAllNotes()
    },
    null,
    2
  );
}

export function importUserData(jsonText) {
  const parsed = JSON.parse(jsonText);
  if (Array.isArray(parsed.favorites)) {
    writeJSON(KEYS.FAVS, parsed.favorites);
  }
  if (parsed.notes && typeof parsed.notes === 'object') {
    writeJSON(KEYS.NOTES, parsed.notes);
  }
}
