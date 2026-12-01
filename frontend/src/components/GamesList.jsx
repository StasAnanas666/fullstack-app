const GamesList = ({ games }) => {
    return (
        <ul className="list-group my-4">
            {games.map((game) => (
                <li
                    key={game.id}
                    className="list-group-item list-group-item-dark"
                >
                    <span className="fw-bold">Название: </span>
                    {game.title}
                    <br />
                    <span className="fw-bold">Издатель: </span>
                    {game.publisher}
                    <br />
                    <span className="fw-bold">Жанр: </span>
                    {game.genre}
                    <br />
                    <span className="fw-bold">Рейтинг: </span>
                    {game.rating}
                    <br />
                    <span className="fw-bold">Год выхода: </span>
                    {game.year}
                </li>
            ))}
        </ul>
    );
};

export default GamesList;
