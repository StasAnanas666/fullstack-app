import { useState } from "react";

const GameForm = ({ games, setGames }) => {
    //состояния для полей ввода
    const [title, setTitle] = useState("");
    const [publisher, setPublisher] = useState("");
    const [genre, setGenre] = useState("");
    const [rating, setRating] = useState("");
    const [year, setYear] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        fetch("/api/games", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ title, publisher, genre, rating, year }),
        })
            .then((res) => res.json())
            .then((game) => setGames([...games, game]))
            .catch(() => setGames(games));
        //очистка полей ввода
        setTitle("");
        setPublisher("");
        setGenre("");
        setRating("");
        setYear("");
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="row g-3">
                <div className="col-md-6 col-12">
                    <div className="form-group">
                        <label htmlFor="title" className="form-label">
                            Название:{" "}
                        </label>
                        <input
                            type="text"
                            id="title"
                            className="form-control"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                    </div>
                </div>
                <div className="col-md-6 col-12">
                    <div className="form-group">
                        <label htmlFor="publisher" className="form-label">
                            Издатель:{" "}
                        </label>
                        <input
                            type="text"
                            id="publisher"
                            className="form-control"
                            value={publisher}
                            onChange={(e) => setPublisher(e.target.value)}
                        />
                    </div>
                </div>
                <div className="col-md-4 col-12">
                    <div className="form-group">
                        <label htmlFor="genre" className="form-label">
                            Жанр:{" "}
                        </label>
                        <input
                            type="text"
                            id="genre"
                            className="form-control"
                            value={genre}
                            onChange={(e) => setGenre(e.target.value)}
                        />
                    </div>
                </div>
                <div className="col-md-4 col-12">
                    <div className="form-group">
                        <label htmlFor="rating" className="form-label">
                            Рейтинг:{" "}
                        </label>
                        <input
                            type="number"
                            min={0}
                            max={10}
                            step={0.1}
                            id="rating"
                            className="form-control"
                            value={rating}
                            onChange={(e) => setRating(e.target.value)}
                        />
                    </div>
                </div>
                <div className="col-md-4 col-12">
                    <div className="form-group">
                        <label htmlFor="year" className="form-label">
                            Год выхода:{" "}
                        </label>
                        <input
                            type="number"
                            min={1960}
                            max={2050}
                            id="year"
                            className="form-control"
                            value={year}
                            onChange={(e) => setYear(e.target.value)}
                        />
                    </div>
                </div>
                <div className="col-12">
                    <button type="submit" className="btn btn-outline-success">
                        Сохранить
                    </button>
                </div>
            </div>
        </form>
    );
};

export default GameForm;
