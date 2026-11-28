import { HashRouter, Routes, Route } from "react-router";
import LoginPage from "./pages/loginpage";
import Boeken from "./pages/boeken";
import Auteurs from "./pages/auteurs"
import Genres from "./pages/genres"

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/boeken" element={<Boeken/>}/>
        <Route path="/auteurs" element={<Auteurs/>}/>
        <Route path="/genres" element={<Genres/>}/>
      </Routes>
    </HashRouter>
  );
}