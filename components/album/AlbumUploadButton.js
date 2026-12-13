import { useState } from "react";
import exifr from "exifr";
import { planUpload, albumLabel } from "../../lib/uploadPlan";

// Botão "Enviar fotos" da lista de álbuns.
// Só aparece para o dono ou para convidados com canUploadPhotos.
// O álbum de cada foto sai da data do EXIF (depois do nome dd-mm-aaaa, depois Sem data),
// então o álbum do mês é criado na primeira foto enviada.

async function readExifDate(file) {
  try {
    const data = await exifr.parse(file, ["DateTimeOriginal", "CreateDate"]);
    return data?.DateTimeOriginal || data?.CreateDate || null;
  } catch {
    return null;
  }
}

async function sendOne(file) {
  const plan = planUpload({
    fileName: file.name,
    fileType: file.type,
    exifDate: await readExifDate(file),
  });

  const urlRes = await fetch("/api/album/upload-url", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      fileName: file.name,
      fileType: file.type,
      s3Key: plan.s3Key,
    }),
  });
  if (!urlRes.ok) throw new Error("upload-url");
  const { uploadUrl } = await urlRes.json();

  const putRes = await fetch(uploadUrl, { method: "PUT", body: file });
  if (!putRes.ok) throw new Error("s3");

  const addRes = await fetch("/api/album/add-photo", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      albumCode: plan.albumCode,
      s3Key: plan.s3Key,
      takenDate: plan.takenDate,
    }),
  });
  if (!addRes.ok) throw new Error("add-photo");

  return plan;
}

export default function AlbumUploadButton({ canUpload, onDone }) {
  const [progress, setProgress] = useState(null);
  const [result, setResult] = useState(null);

  if (!canUpload) return null;

  const uploading = progress !== null;

  const handleChange = async (event) => {
    const files = Array.from(event.target.files || []);
    event.target.value = "";
    if (!files.length) return;

    setResult(null);
    const perAlbum = {};
    const failed = [];

    for (let i = 0; i < files.length; i += 1) {
      setProgress({ current: i + 1, total: files.length });
      try {
        const plan = await sendOne(files[i]);
        perAlbum[plan.albumCode] = (perAlbum[plan.albumCode] || 0) + 1;
      } catch (err) {
        console.error(
          "[AlbumUpload] Falha ao enviar",
          files[i].name,
          err?.message,
        );
        failed.push(files[i].name);
      }
    }

    setProgress(null);
    setResult({ total: files.length, perAlbum, failed });
    if (onDone) onDone();
  };

  const sent = result ? result.total - result.failed.length : 0;
  const plural = result && result.total > 1;

  return (
    <div style={{ display: "inline-flex", flexDirection: "column", gap: 6 }}>
      <label
        style={{
          padding: "8px 16px",
          borderRadius: 999,
          cursor: uploading ? "wait" : "pointer",
          background: "#16a34a",
          color: "#fff",
          fontWeight: 500,
          fontSize: "0.9rem",
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          opacity: uploading ? 0.7 : 1,
        }}
      >
        {uploading
          ? `Enviando ${progress.current} de ${progress.total}...`
          : "Enviar fotos"}
        <input
          data-testid="album-upload-input"
          type="file"
          accept="image/*"
          multiple
          onChange={handleChange}
          disabled={uploading}
          style={{ display: "none" }}
        />
      </label>
      {result && (
        <div style={{ fontSize: "0.8rem", lineHeight: 1.5 }} role="status">
          <div>
            {sent} de {result.total}{" "}
            {plural ? "fotos enviadas" : "foto enviada"}
          </div>
          {Object.entries(result.perAlbum).map(([code, n]) => (
            <div key={code}>
              {albumLabel(code)}: {n}
            </div>
          ))}
          {result.failed.map((name) => (
            <div key={name} style={{ color: "#dc2626" }}>
              Não enviada: {name}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
