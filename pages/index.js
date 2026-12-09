import Head from "next/head";
import Header from "../components/common/Header";
import Footer from "../components/common/Footer";
import HeroSection from "../components/sections/HeroSection";
import ExperienceSection from "../components/sections/ExperienceSection";
import ProjectsSection from "../components/sections/ProjectsSection";
import ServicesSection from "../components/sections/ServicesSection";
import StackSection from "../components/sections/StackSection";
import GithubSection from "../components/sections/GithubSection";
import AlbumBand from "../components/sections/AlbumBand";
import ContactSection from "../components/sections/ContactSection";
import { getGithubStats } from "../lib/github";

export async function getStaticProps() {
  let github = null;
  try {
    github = await getGithubStats({ token: process.env.GITHUB_TOKEN });
  } catch {
    github = null;
  }
  return { props: { github: github ?? null }, revalidate: 3600 };
}

export default function Home({ github }) {
  return (
    <>
      <Head>
        <title>Jonathas Cunha · Infraestrutura, DevOps e software</title>
        <meta
          name="description"
          content="Portfólio de Jonathas Cunha: SysAdmin, DevOps e Supervisor de Inteligência de Dados. Jnths Tecnologia."
        />
      </Head>
      <div className="site">
        <Header />
        <main>
          <HeroSection />
          <ExperienceSection />
          <ProjectsSection />
          <ServicesSection />
          <StackSection />
          <GithubSection stats={github} />
          <AlbumBand />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
}
