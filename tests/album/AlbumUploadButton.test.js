import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import exifr from "exifr";
import AlbumUploadButton from "../../components/album/AlbumUploadButton";

jest.mock("exifr", () => ({ __esModule: true, default: { parse: jest.fn() } }));

function okJson(body) {
  return Promise.resolve({ ok: true, json: () => Promise.resolve(body) });
}

function mockApis({ failAddFor } = {}) {
  global.fetch = jest.fn((url, opts) => {
    if (url === "/api/album/upload-url")
      return okJson({ uploadUrl: "https://s3.mock/put" });
    if (url === "https://s3.mock/put") return Promise.resolve({ ok: true });
    if (url === "/api/album/add-photo") {
      const body = JSON.parse(opts.body);
      if (failAddFor && body.albumCode === failAddFor) {
        return Promise.resolve({
          ok: false,
          json: () => Promise.resolve({ error: "x" }),
        });
      }
      return okJson({ ok: true });
    }
    throw new Error("url inesperada " + url);
  });
}

function pick(files) {
  const input = screen.getByTestId("album-upload-input");
  fireEvent.change(input, { target: { files } });
}

const jpg = (name) => new File(["x"], name, { type: "image/jpeg" });

describe("AlbumUploadButton", () => {
  afterEach(() => jest.clearAllMocks());

  it("não aparece para quem não pode enviar", () => {
    const { container } = render(<AlbumUploadButton canUpload={false} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("aparece para quem pode enviar e aceita várias imagens", () => {
    render(<AlbumUploadButton canUpload />);
    expect(screen.getByText("Enviar fotos")).toBeInTheDocument();
    const input = screen.getByTestId("album-upload-input");
    expect(input).toHaveAttribute("accept", "image/*");
    expect(input).toHaveAttribute("multiple");
  });

  it("cria o álbum pela data do EXIF, renomeia e avisa onde cada foto foi", async () => {
    mockApis();
    exifr.parse
      .mockResolvedValueOnce({
        DateTimeOriginal: new Date(2026, 11, 5, 10, 15, 0),
      })
      .mockResolvedValueOnce(undefined);
    const onDone = jest.fn();
    render(<AlbumUploadButton canUpload onDone={onDone} />);

    pick([jpg("IMG_0001.jpg"), jpg("WhatsApp Image.jpg")]);

    await waitFor(() => expect(onDone).toHaveBeenCalled());

    const urlCalls = global.fetch.mock.calls.filter(
      ([u]) => u === "/api/album/upload-url",
    );
    const keys = urlCalls.map(([, o]) => JSON.parse(o.body).s3Key);
    expect(keys[0]).toMatch(
      /^albuns\/122026\/05-12-2026_101500_[a-z0-9]{4}\.jpg$/,
    );
    expect(keys[1]).toMatch(/^albuns\/SEM-DATA\/_SEM-DATA_[a-z0-9]{8}\.jpg$/);

    const addBodies = global.fetch.mock.calls
      .filter(([u]) => u === "/api/album/add-photo")
      .map(([, o]) => JSON.parse(o.body));
    expect(addBodies[0]).toEqual(
      expect.objectContaining({
        albumCode: "122026",
        takenDate: "2026-12-05",
        s3Key: keys[0],
      }),
    );
    expect(addBodies[1]).toEqual(
      expect.objectContaining({
        albumCode: "SEM-DATA",
        takenDate: null,
        s3Key: keys[1],
      }),
    );

    expect(screen.getByText(/2 de 2 fotos enviadas/i)).toBeInTheDocument();
    expect(screen.getByText(/12\/2026: 1/)).toBeInTheDocument();
    expect(screen.getByText(/sem data: 1/i)).toBeInTheDocument();
  });

  it("se o EXIF falhar ao ler, usa o nome no padrão", async () => {
    mockApis();
    exifr.parse.mockRejectedValueOnce(new Error("arquivo sem EXIF"));
    render(<AlbumUploadButton canUpload onDone={jest.fn()} />);

    pick([jpg("05-03-2024_1.jpg")]);

    await screen.findByText(/1 de 1 foto enviada/i);
    const key = JSON.parse(
      global.fetch.mock.calls.find(([u]) => u === "/api/album/upload-url")[1]
        .body,
    ).s3Key;
    expect(key).toMatch(/^albuns\/032024\/05-03-2024_000000_[a-z0-9]{4}\.jpg$/);
  });

  it("falha numa foto não para as outras e lista o que falhou", async () => {
    mockApis({ failAddFor: "122026" });
    exifr.parse
      .mockResolvedValueOnce({
        DateTimeOriginal: new Date(2026, 11, 5, 10, 15, 0),
      })
      .mockResolvedValueOnce({ CreateDate: new Date(2025, 0, 2, 9, 0, 0) });
    const onDone = jest.fn();
    render(<AlbumUploadButton canUpload onDone={onDone} />);

    pick([jpg("a.jpg"), jpg("b.jpg")]);

    await screen.findByText(/1 de 2 fotos enviadas/i);
    expect(screen.getByText(/01\/2025: 1/)).toBeInTheDocument();
    expect(screen.getByText(/não enviada: a\.jpg/i)).toBeInTheDocument();
    expect(onDone).toHaveBeenCalled();
  });

  it("enquanto envia, mostra o progresso e trava o botão", async () => {
    let release;
    global.fetch = jest.fn(() => new Promise((r) => (release = r)));
    exifr.parse.mockResolvedValue(undefined);
    render(<AlbumUploadButton canUpload />);

    pick([jpg("a.jpg")]);

    await screen.findByText(/enviando 1 de 1/i);
    expect(screen.getByTestId("album-upload-input")).toBeDisabled();
    release({ ok: false, json: () => Promise.resolve({}) });
  });

  it("foto sem EXIF com nome 122026.jpg vai para o álbum 12/2026", async () => {
    mockApis();
    exifr.parse.mockResolvedValueOnce(undefined);
    render(<AlbumUploadButton canUpload onDone={jest.fn()} />);

    pick([jpg("122026.jpg")]);

    await screen.findByText(/1 de 1 foto enviada/i);
    expect(screen.getByText(/12\/2026: 1/)).toBeInTheDocument();
    const add = JSON.parse(
      global.fetch.mock.calls.find(([u]) => u === "/api/album/add-photo")[1]
        .body,
    );
    expect(add).toEqual(
      expect.objectContaining({ albumCode: "122026", takenDate: null }),
    );
    expect(add.s3Key).toMatch(/^albuns\/122026\/12-2026_[a-z0-9]{8}\.jpg$/);
  });
});
