import "./App.css";
import NavBar from "./navbar/navbar";
import AboutMe from "./aboutMe/aboutMe";
import WebDev from "./webDevSkills/webDevSkills";
import Projects from "./projects/projects";
import EducationDetails from "./education/education";
import Footer from "./footer/footer";

function App() {
  return (
    <div className="App">
      <NavBar />
      <AboutMe />
      <WebDev />
      <Projects />
      <EducationDetails />
      <Footer />
    </div>
  );
}

export default App;
