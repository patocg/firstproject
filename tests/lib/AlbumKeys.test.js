import {
  isValidAlbumCode,
  isValidAlbumKey,
  isValidTakenDate,
} from "../../lib/albumKeys";

describe("isValidAlbumCode", () => {
  it.each(["012025", "122026", "SEM-DATA"])("aceita %s", (c) => {
    expect(isValidAlbumCode(c)).toBe(true);
  });

  it.each([
    "132026",
    "002026",
    "12026",
    "2026-12",
    "sem-data",
    "",
    null,
    undefined,
    122026,
  ])("recusa %p", (c) => {
    expect(isValidAlbumCode(c)).toBe(false);
  });
});

describe("isValidAlbumKey", () => {
  it("aceita chave dentro da pasta do próprio álbum", () => {
    expect(
      isValidAlbumKey("albuns/122026/25-12-2026_101500_ab12.jpg", "122026"),
    ).toBe(true);
    expect(
      isValidAlbumKey("albuns/SEM-DATA/_SEM-DATA_ab12cd34.jpg", "SEM-DATA"),
    ).toBe(true);
  });

  it("sem albumCode informado, só exige pasta de álbum válida", () => {
    expect(isValidAlbumKey("albuns/012025/foto.jpg")).toBe(true);
  });

  it("aceita os nomes que o botão de dentro do álbum já envia hoje", () => {
    expect(isValidAlbumKey("albuns/122026/25-12-2026_1.jpg", "122026")).toBe(
      true,
    );
    expect(
      isValidAlbumKey("albuns/SEM-DATA/_SEM-DATA_praia.jpg", "SEM-DATA"),
    ).toBe(true);
  });

  it.each([
    ["fora da pasta de álbuns", "album/123-foto.jpg", undefined],
    ["outra pasta do bucket", "backup/foto.jpg", undefined],
    ["pasta de álbum inválida", "albuns/132026/foto.jpg", undefined],
    ["subpasta", "albuns/122026/x/foto.jpg", undefined],
    ["subida de diretório", "albuns/122026/../segredo.txt", undefined],
    ["nome vazio", "albuns/122026/", undefined],
    ["pasta diferente do albumCode", "albuns/112026/foto.jpg", "122026"],
    ["não é texto", 123, undefined],
  ])("recusa %s", (_, key, code) => {
    expect(isValidAlbumKey(key, code)).toBe(false);
  });
});

describe("isValidTakenDate", () => {
  it("aceita null e AAAA-MM-DD válida", () => {
    expect(isValidTakenDate(null)).toBe(true);
    expect(isValidTakenDate(undefined)).toBe(true);
    expect(isValidTakenDate("2026-12-25")).toBe(true);
  });

  it.each(["25-12-2026", "2026-13-01", "2026-12-32", "texto", 20261225])(
    "recusa %p",
    (d) => {
      expect(isValidTakenDate(d)).toBe(false);
    },
  );
});
