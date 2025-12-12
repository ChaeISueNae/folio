import Info from "./pages/Info";
import Introduce from "./pages/Introduce";
import "./App.scss";
import Skills from "./pages/Skills";
import Project from "./pages/Project";

export default function App() {
  return (
    <div className="App">
      <div className="size-container">
        <div className="Introduce">
          <Introduce />
        </div>
        <div className="Info">
          <Info />
        </div>
        <div className="Skills">
          <Skills />
        </div>
        <div className="Project">
          <Project />
        </div>
      </div>
    </div>
  );
}