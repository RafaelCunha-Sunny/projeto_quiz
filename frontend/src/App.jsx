import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Quiz from "./pages/Quiz.jsx";
import Ranking from "./pages/Ranking.jsx";

function App () {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/quiz" element={<Quiz />} />
      <Route path="/ranking" element={<Ranking />} />
    </Routes>
    </BrowserRouter>
  );
}

export default App;