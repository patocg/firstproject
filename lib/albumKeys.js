// Regras de nome de álbum e de caminho no bucket, usadas no navegador e nas APIs.
// Álbum é MMAAAA (ex.: 122026) ou SEM-DATA. Toda foto fica em albuns/<álbum>/<arquivo>.

const ALBUM_RE = /^(?:(?:0[1-9]|1[0-2])\d{4}|SEM-DATA)$/;
const KEY_RE = /^albuns\/([^/]+)\/([^/]+)$/;

export function isValidAlbumCode(code) {
  return typeof code === "string" && ALBUM_RE.test(code);
}

export function isValidAlbumKey(key, albumCode) {
  if (typeof key !== "string") return false;
  const m = KEY_RE.exec(key);
  if (!m) return false;
  const [, folder, file] = m;
  if (!isValidAlbumCode(folder)) return false;
  if (file === "." || file === ".." || file.includes("..")) return false;
  if (albumCode !== undefined && folder !== albumCode) return false;
  return true;
}

export function isValidTakenDate(value) {
  if (value === null || value === undefined) return true;
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value))
    return false;
  const [y, m, d] = value.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}
