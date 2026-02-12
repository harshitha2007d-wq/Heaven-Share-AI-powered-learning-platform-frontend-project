import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Only import React components that exist inside src (not login/signup)
import Dashboard from "./Dashboard";
import ARVR from "./ARVR";
import AIExperiments from "./AIExperiments";
import AutoClass from "./AutoClass";
import ChemistryLab from "./ChemistryLab";
import PhysicsLab from "./PhysicsLab";
import ProgrammingLab from "./ProgrammingLab";
import StudyMaterial from "./StudyMaterial";
import TLRE from "./TLRE";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/arvr" element={<ARVR />} />
        <Route path="/ai-experiments" element={<AIExperiments />} />
        <Route path="/autoclass" element={<AutoClass />} />
        <Route path="/chemistry-lab" element={<ChemistryLab />} />
        <Route path="/physics-lab" element={<PhysicsLab />} />
        <Route path="/programming-lab" element={<ProgrammingLab />} />
        <Route path="/study-material" element={<StudyMaterial />} />
        <Route path="/tlre" element={<TLRE />} />
      </Routes>
    </Router>
  );
}

export default App;