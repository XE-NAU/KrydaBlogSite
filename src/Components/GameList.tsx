import { NavLink } from "react-router";
import {useEffect,useState } from "react";

function GameList() {
    
    const [clickedGame, setClickedGame] = useState<string>();
    useEffect(() => {
        document.title = clickedGame === "Gamejam" ? `Gamejam Games - Kryda Studio` : "Current - Kryda Studio";
    }, [clickedGame]);
    return (
        <div className="absolute left-0 top-full z-50 pt-3">
            <ul className="min-w-40 bg-nav-bg border border-nav-border rounded-md py-2 shadow-lg">
                <li>
                    <NavLink to="/games/gamejam" className="block px-4 py-2 text-sm text-nav-text/80 hover:text-nav-text hover:bg-nav-border" onClick={() => setClickedGame("Gamejam")}>
                        GameJam
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/games/current" className="block px-4 py-2 text-sm text-nav-text/80 hover:text-nav-text hover:bg-nav-border" onClick={() => setClickedGame("Current")}>
                        Current
                    </NavLink>
                </li>
            </ul>
        </div>
    );
}

export default GameList;