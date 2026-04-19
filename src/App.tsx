import { LanguageProvider } from './contexts/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ExecutiveSummary from './components/ExecutiveSummary';
import Concept from './components/Concept';
import Ecosystem from './components/Ecosystem';
import Infrastructure from './components/Infrastructure';
import Impact from './components/Impact';
import Investment from './components/Investment';
import Validation from './components/Validation';
import DataCenter from './components/DataCenter';
import GrandPrixCircuit from './components/GrandPrixCircuit';
import PrincipidoTouros from './components/PrincipidoTouros';
import Contact from './components/Contact';

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen">
        <Navbar />
        <Hero />
        <ExecutiveSummary />
        <Concept />
        <Ecosystem />
        <Infrastructure />
        <DataCenter />
        <GrandPrixCircuit />
        <PrincipidoTouros />
        <Impact />
        <Investment />
        <Validation />
        <Contact />
      </div>
    </LanguageProvider>
  );
}

export default App;
