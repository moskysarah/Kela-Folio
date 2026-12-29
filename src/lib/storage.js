export const memory = new Map();

export const storage = {
  get(key) {
    try {
      return localStorage.getItem(key) ?? memory.get(key) ?? null;
    } catch {
      return memory.get(key) ?? null;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, value);
      return true;
    } catch (error) {
      return error instanceof DOMException && error.name === 'QuotaExceededError'
        ? false
        : (memory.set(key, value), true);
    }
  },
  del(key) {
    memory.delete(key);
    try {
      localStorage.removeItem(key);
    } catch {}
  },
};
