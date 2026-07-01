/**
 * Lee un valor de localStorage sin romper navegadores restrictivos.
 *
 * @param {string} key Clave.
 * @param {string} [warningMessage] Mensaje opcional si falla la lectura.
 * @returns {string | null} Valor guardado.
 */
export function readStorageValue(key, warningMessage = '') {
  try {
    return globalThis.localStorage?.getItem(key) ?? null;
  } catch (error) {
    warnStorageError(warningMessage, error);
    return null;
  }
}

/**
 * Guarda un valor en localStorage sin romper navegadores restrictivos.
 *
 * @param {string} key Clave.
 * @param {string} value Valor.
 * @param {string} [warningMessage] Mensaje opcional si falla la escritura.
 */
export function writeStorageValue(key, value, warningMessage = '') {
  try {
    globalThis.localStorage?.setItem(key, value);
  } catch (error) {
    warnStorageError(warningMessage, error);
  }
}

/**
 * Borra un valor de localStorage sin romper navegadores restrictivos.
 *
 * @param {string} key Clave.
 * @param {string} [warningMessage] Mensaje opcional si falla el borrado.
 */
export function removeStorageValue(key, warningMessage = '') {
  try {
    globalThis.localStorage?.removeItem(key);
  } catch (error) {
    warnStorageError(warningMessage, error);
  }
}

/**
 * Registra errores de almacenamiento solo cuando el llamador aporta contexto.
 *
 * @param {string} warningMessage Mensaje opcional.
 * @param {unknown} error Error capturado.
 */
function warnStorageError(warningMessage, error) {
  if (warningMessage) {
    console.warn(warningMessage, error);
  }
}
