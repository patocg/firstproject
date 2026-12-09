export default function HeroSection() {
  return (
    <div className="wrap">
      <div className="hero">
        <div className="kicker">whoami</div>
        <h1>
          Jonathas Cunha.
          <br />
          <em>Infraestrutura, DevOps</em> e software que resolve.
        </h1>
        <p className="lead">
          Gestor de TI responsável pela infraestrutura inteira de um grupo de
          varejo com várias unidades: redes, servidores, virtualização, backup,
          segurança e as aplicações internas que rodam em cima disso. Estudante
          de Engenharia de Software.
        </p>
        <div className="ctas">
          <a className="btn pri" href="#projetos">
            Ver projetos
          </a>
          <a className="btn" href="#contato">
            Falar comigo
          </a>
        </div>
        <div className="term" aria-label="Resumo em formato de terminal">
          <div>
            <span className="p">jonathas@jnths</span>:
            <span className="v">~</span>${" "}
            <span className="w">uptime --carreira</span>
          </div>
          <div>
            infra multi-site · VPN WireGuard · Proxmox/ESXi · CI/CD ·
            Python/Next.js
          </div>
          <div>
            <span className="p">jonathas@jnths</span>:
            <span className="v">~</span>$ <span className="w">status</span>
          </div>
          <div>
            disponível para projetos pela{" "}
            <span className="w">Jnths Tecnologia</span>
          </div>
        </div>
      </div>
    </div>
  );
}
