import "./index.css";
import { Routes, Route, BrowserRouter } from "react-router";
import Blog from "./pages/Blog";
import About from "./pages/About";
import Merchendise from "./pages/Merchendise";
import Games from "./pages/Games";
import GameJam from "./pages/Gamejam";
import Current from "./pages/Current";

import Navbar from "./Components/Navbar";
import Fotter from "./Components/Fotter";

export function App() {
    return (
        <BrowserRouter>
            <div className="min-h-screen flex flex-col">
                <Navbar />
                <main className="flex-1 w-full max-w-6xl mx-auto px-4 md:px-8 py-12">
                    <Routes>
                        <Route path="/" element={<Blog />} />
                        <Route path="/games" element={<Games />} />
                        <Route path="/Merchendise" element={<Merchendise />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/games/gamejam" element={<GameJam />} />
                        <Route path="/games/current" element={<Current />} />

                    </Routes>
                </main>
                <Fotter />
            </div>
        </BrowserRouter>
    );
}

export default App;
