import { planUpload, albumLabel } from "../../lib/uploadPlan";

const rand = () => "ab12";

describe("planUpload", () => {
  it("usa a data do EXIF e renomeia para dd-mm-aaaa_hhmmss_xxxx", () => {
    const p = planUpload({
      fileName: "IMG_0001.JPG",
      fileType: "image/jpeg",
      exifDate: new Date(2026, 11, 5, 10, 15, 0),
      rand,
    });
    expect(p).toEqual({
      albumCode: "122026",
      takenDate: "2026-12-05",
      source: "exif",
      s3Key: "albuns/122026/05-12-2026_101500_ab12.jpg",
    });
  });

  it("EXIF vence o nome no padrão quando os dois existem", () => {
    const p = planUpload({
      fileName: "01-01-2020_1.jpg",
      fileType: "image/jpeg",
      exifDate: new Date(2026, 11, 5, 8, 0, 5),
      rand,
    });
    expect(p.albumCode).toBe("122026");
    expect(p.source).toBe("exif");
  });

  it("sem EXIF, usa o nome no padrão dd-mm-aaaa, com hora 000000", () => {
    const p = planUpload({
      fileName: "25-12-2026_2.png",
      fileType: "image/png",
      exifDate: null,
      rand,
    });
    expect(p).toEqual({
      albumCode: "122026",
      takenDate: "2026-12-25",
      source: "nome",
      s3Key: "albuns/122026/25-12-2026_000000_ab12.png",
    });
  });

  it("sem EXIF, nome MMAAAA vai para esse álbum, sem dia", () => {
    const p = planUpload({
      fileName: "122026.jpg",
      fileType: "image/jpeg",
      exifDate: null,
      rand,
    });
    expect(p).toEqual({
      albumCode: "122026",
      takenDate: null,
      source: "nome-album",
      s3Key: "albuns/122026/12-2026_ab12.jpg",
    });
  });

  it("nome MMAAAA aceita sufixo (122026_2.jpg, 122026-praia.jpg)", () => {
    expect(
      planUpload({
        fileName: "122026_2.jpg",
        fileType: "image/jpeg",
        exifDate: null,
        rand,
      }).albumCode,
    ).toBe("122026");
    expect(
      planUpload({
        fileName: "122026-praia.jpg",
        fileType: "image/jpeg",
        exifDate: null,
        rand,
      }).albumCode,
    ).toBe("122026");
  });

  it("nome MMAAAA com mês ou ano impossível não vale", () => {
    expect(
      planUpload({
        fileName: "132026.jpg",
        fileType: "image/jpeg",
        exifDate: null,
        rand,
      }).source,
    ).toBe("sem-data");
    expect(
      planUpload({
        fileName: "123456.jpg",
        fileType: "image/jpeg",
        exifDate: null,
        rand,
      }).source,
    ).toBe("sem-data");
    expect(
      planUpload({
        fileName: "1220261.jpg",
        fileType: "image/jpeg",
        exifDate: null,
        rand,
      }).source,
    ).toBe("sem-data");
  });

  it("EXIF vence o nome MMAAAA", () => {
    const p = planUpload({
      fileName: "122026.jpg",
      fileType: "image/jpeg",
      exifDate: new Date(2025, 6, 14, 16, 42, 9),
      rand,
    });
    expect(p.albumCode).toBe("072025");
  });

  it("sem EXIF e sem nome no padrão, vai para Sem data", () => {
    const p = planUpload({
      fileName: "IMG_0001.jpg",
      fileType: "image/jpeg",
      exifDate: null,
      rand,
    });
    expect(p).toEqual({
      albumCode: "SEM-DATA",
      takenDate: null,
      source: "sem-data",
      s3Key: "albuns/SEM-DATA/_SEM-DATA_ab12.jpg",
    });
  });

  it("ignora EXIF inválido (data zerada ou objeto ruim) e cai para o nome", () => {
    const p = planUpload({
      fileName: "05-03-2024.jpg",
      fileType: "image/jpeg",
      exifDate: new Date("invalid"),
      rand,
    });
    expect(p.source).toBe("nome");
    expect(p.albumCode).toBe("032024");
  });

  it("ignora EXIF fora de faixa (antes de 1900 ou no futuro)", () => {
    const futuro = new Date();
    futuro.setFullYear(futuro.getFullYear() + 2);
    expect(
      planUpload({
        fileName: "x.jpg",
        fileType: "image/jpeg",
        exifDate: futuro,
        rand,
      }).source,
    ).toBe("sem-data");
    expect(
      planUpload({
        fileName: "x.jpg",
        fileType: "image/jpeg",
        exifDate: new Date(1800, 0, 1),
        rand,
      }).source,
    ).toBe("sem-data");
  });

  it("nome no padrão com data impossível não vale", () => {
    const p = planUpload({
      fileName: "31-02-2024.jpg",
      fileType: "image/jpeg",
      exifDate: null,
      rand,
    });
    expect(p.source).toBe("sem-data");
  });

  it("sem extensão no nome, deduz pelo tipo", () => {
    const p = planUpload({
      fileName: "foto",
      fileType: "image/heic",
      exifDate: null,
      rand,
    });
    expect(p.s3Key).toBe("albuns/SEM-DATA/_SEM-DATA_ab12.heic");
  });

  it("gera código aleatório quando não recebe rand", () => {
    const p = planUpload({
      fileName: "x.jpg",
      fileType: "image/jpeg",
      exifDate: null,
    });
    expect(p.s3Key).toMatch(/^albuns\/SEM-DATA\/_SEM-DATA_[a-z0-9]{8}\.jpg$/);
  });
});

describe("albumLabel", () => {
  it("mostra MM/AAAA e Sem data", () => {
    expect(albumLabel("122026")).toBe("12/2026");
    expect(albumLabel("SEM-DATA")).toBe("Sem data");
  });
});
