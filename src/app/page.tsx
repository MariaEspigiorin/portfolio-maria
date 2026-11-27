import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import Hero from "../components/home/Hero";
import ProjectsShowcase from "../components/home/ProjectsShowcase";
import SelectedWork from "../components/home/SelectedWork";
import ProcessExpertiseServices from "../components/home/ProcessExpertiseServices";
import About from "../components/home/About";
import Testimonials from "../components/home/Testimonials";
import ContactCTA from "../components/home/ContactCTA";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <ProjectsShowcase />
      <SelectedWork />
      <ProcessExpertiseServices />
      <About />
      <Testimonials />
      <ContactCTA />
      <Footer />
    </>
  );
}
