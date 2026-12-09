import AlbumLink from "../common/AlbumLink";

export default function AlbumBand() {
  return (
    <section className="s" id="album">
      <div className="wrap">
        <div className="albumband">
          <div>
            <h2>Álbum da família</h2>
            <p>
              Espaço privado com as fotos da família. Só entra quem está na
              lista de convidados, com a conta Google.
            </p>
            <div className="lockrow">
              <span aria-hidden="true">🔒</span> Acesso por convite · login
              Google
            </div>
            <div className="ctas">
              <AlbumLink className="btn pri">Entrar no álbum</AlbumLink>
            </div>
          </div>
          <div className="polas" aria-hidden="true">
            <div className="pola">
              <i />
            </div>
            <div className="pola">
              <i />
            </div>
            <div className="pola">
              <i />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
