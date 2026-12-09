import Link from "next/link";
import AlbumLink from "./AlbumLink";
import { nav } from "../../data/portfolio";

export default function Header() {
  return (
    <header className="hdr">
      <div className="wrap">
        <Link href="/" className="logo">
          jnths
        </Link>
        <nav className="nav" aria-label="Seções">
          {nav.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
        <AlbumLink className="albumbtn">
          <span aria-hidden="true">🔒</span> Álbum da família
        </AlbumLink>
      </div>
    </header>
  );
}
