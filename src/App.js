import './App.css';
import NavBar from './navbar/navbar';
import AboutMe from './aboutMe/aboutMe';
import RevueltoShowcase from './showcase/RevueltoShowcase';
import WebDev from './webDevSkills/webDevSkills';
import Projects from './projects/projects';
import EngineeringTerminal from './terminal/EngineeringTerminal';
import EducationDetails from './education/education';
import Footer from './footer/footer';

function App() {
  return (
    <div className="App">
      <NavBar />
      <AboutMe />
      <RevueltoShowcase />
      <WebDev />
      <Projects />
      <EngineeringTerminal />
      <EducationDetails />
      <Footer />
    </div>
  );
}

export default App;
