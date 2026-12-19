import Hero from "../components/Hero";
import Projects from "../components/Projects";
import {
  About,
  Skills,
  Experience,
  Achievements,
  Contact,
} from "../components/Chapters";
export default function Page() {
  return (
    <main>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Achievements />
      <Contact
        direct={Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_FROM_EMAIL)}
        web3formsKey={process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY}
      />
    </main>
  );
}
