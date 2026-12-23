import Footer from '@/components/common/Footer';
import Navbar from '@/components/common/Navbar';
import Contact from '@/components/Contact';
import HeroSection from '@/components/HeroSection';
import KindWords from '@/components/KindWords';
import MoreProjects from '@/components/MoreProjects';
import MyJourney from '@/components/MyJourney';
import TechStack from '@/components/TechStack';
import WorkSection from '@/components/WorkSection';
export default function Portfolio() {
  return (
    <>
    {/* Navbar */}
    <Navbar/>

    {/* heroSection */}
    <HeroSection/>

    {/* Body : Work */}
    <WorkSection/>

    {/* Body : More Projects */}
    <MoreProjects/>

    {/* Tech stack */}
    <TechStack/>

    {/* My Journey */}
    <MyJourney/>

    {/* Kind words */}
    <KindWords/>

    {/* contact */}
    <Contact/>

    {/* footer */}
    <Footer/>
    </>
  )
}
