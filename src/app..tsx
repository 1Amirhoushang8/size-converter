import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/navbar";
import Weight from "./pages/weight";
import Height from "./pages/height";
import Speed from "./pages/speed";
import BPM from "./pages/BPM";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Navigate to="/weight" />} />
        <Route path="/weight" element={<Weight />} />
        <Route path="/height" element={<Height />} />
        <Route path="/speed" element={<Speed />} />
        <Route path="/bpm" element={<BPM />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
