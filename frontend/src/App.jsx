import { useState, useEffect } from "react";
import GamesList from "./components/GamesList";
import GameForm from "./components/GameForm";

function App() {
    const [games, setGames] = useState([]);

    //выполняем запрос при монтировании компонента, сохраняем список игр в состоянии при успешном выполнении запроса
    useEffect(() => {
        fetch("/api/games")
            .then((r) => r.json())
            .then(setGames)
            .catch(() => setGames([]));
    }, []);

    return (
        <div className="container-fluid-">
            <div className="container">
                <h1 className="mb-4">React Games Store Online</h1>
                <GameForm games={games} setGames={setGames} />
                <GamesList games={games} />
            </div>
        </div>
    );
}

export default App;
