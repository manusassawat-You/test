import { Hero } from './components/Hero';
import { TechnicalSkills } from './components/TechnicalSkills';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Contact } from './components/Contact';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <TechnicalSkills />
      <Projects />
      <Education />
      <Contact />
    </div>
  );
}
