import Navbar from "./components/Navbar"
import Herosection from "./components/Herosection"
import ServiceSection from "./components/ServicesSection"
import Skills from "./components/Skills"
import Aboutme from "./components/Aboutme"
import Projects from "./components/Works"
import RevealAnimation from "./components/AnimationWrapper"

export default function Home() {
  return (
    <>
      <RevealAnimation delay={0} direction="down">
        <Navbar/>
      </RevealAnimation>
      
      <RevealAnimation delay={0.2}>
        <Herosection/>
      </RevealAnimation>

      <RevealAnimation delay={0.4}>
        <ServiceSection/>

        <Skills/>
        <Projects/>
        <Aboutme/>
      </RevealAnimation>
    </>
  );
}