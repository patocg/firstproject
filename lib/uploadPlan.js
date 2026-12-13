// Decide o álbum e o nome no bucket de cada foto enviada pela lista de álbuns.
// Ordem da data: EXIF da foto, depois nome no padrão dd-mm-aaaa, depois Sem data.
// Nome no bucket: dd-mm-aaaa_hhmmss_xxxx.ext (ou _SEM-DATA_xxxxxxxx.ext), para nunca colidir.

const pad = (n, size = 2) => String(n).padStart(size, "0");

const TYPE_EXT = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/heic": "heic",
  "image/heif": "heif",
  "image/gif": "gif",
};

function randomCode(len) {
  const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  let out = "";
  const cryptoObj =
    typeof globalThis !== "undefined" ? globalThis.crypto : undefined;
  if (cryptoObj && cryptoObj.getRandomValues) {
    const buf = new Uint8Array(len);
    cryptoObj.getRandomValues(buf);
    for (const b of buf) out += chars[b % chars.length];
    return out;
  }
  for (let i = 0; i < len; i += 1)
    out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

function extensionOf(fileName, fileType) {
  const m = /\.([A-Za-z0-9]{1,5})$/.exec(fileName || "");
  if (m) return m[1].toLowerCase();
  return TYPE_EXT[fileType] || "jpg";
}

function validExif(date) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) return false;
  const y = date.getFullYear();
  return y >= 1900 && date.getTime() <= Date.now() + 24 * 60 * 60 * 1000;
}

function dateFromName(fileName) {
  const base = (fileName || "").split(".")[0];
  const m = /^(\d{2})-(\d{2})-(\d{4})(?:_|$)/.exec(base);
  if (!m) return null;
  const [, dd, mm, yyyy] = m;
  const d = new Date(Number(yyyy), Number(mm) - 1, Number(dd));
  if (
    d.getFullYear() !== Number(yyyy) ||
    d.getMonth() !== Number(mm) - 1 ||
    d.getDate() !== Number(dd)
  ) {
    return null;
  }
  return d;
}

export function planUpload({
  fileName,
  fileType,
  exifDate,
  rand = randomCode,
}) {
  const ext = extensionOf(fileName, fileType);

  let date = null;
  let source = "sem-data";
  let withTime = false;
  if (validExif(exifDate)) {
    date = exifDate;
    source = "exif";
    withTime = true;
  } else {
    const fromName = dateFromName(fileName);
    if (fromName) {
      date = fromName;
      source = "nome";
    }
  }

  if (!date) {
    return {
      albumCode: "SEM-DATA",
      takenDate: null,
      source,
      s3Key: `albuns/SEM-DATA/_SEM-DATA_${rand(8)}.${ext}`,
    };
  }

  const dd = pad(date.getDate());
  const mm = pad(date.getMonth() + 1);
  const yyyy = String(date.getFullYear());
  const hhmmss = withTime
    ? `${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}`
    : "000000";
  const albumCode = `${mm}${yyyy}`;

  return {
    albumCode,
    takenDate: `${yyyy}-${mm}-${dd}`,
    source,
    s3Key: `albuns/${albumCode}/${dd}-${mm}-${yyyy}_${hhmmss}_${rand(4)}.${ext}`,
  };
}

export function albumLabel(code) {
  if (code === "SEM-DATA") return "Sem data";
  return `${code.slice(0, 2)}/${code.slice(2)}`;
}
