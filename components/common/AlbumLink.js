import Link from "next/link";
import { useSession } from "next-auth/react";

// Com sessão vai direto para /album; sem sessão (ou carregando) passa pela tela de entrada.
export default function AlbumLink({ className, children }) {
  const { status } = useSession() || {};
  const href = status === "authenticated" ? "/album" : "/auth/signin";
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
