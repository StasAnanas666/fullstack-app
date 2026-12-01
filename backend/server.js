const express = require("express");
const cors = require("cors");
const { pool, waitForDb } = require("./db");
const app = express();

const PORT = process.env.PORT || 5000;

//midleware-компоненты
app.use(cors());
app.use(express.json());

//получение списка игр
app.get("/api/games", async (req, res) => {
    const [games] = await pool.query("select * from games");
    return res.json(games);
});

//получение игры по id
app.get("/api/games/:id", async (req, res) => {
    const { id } = req.params;
    //ищем в бд игру по id
    const [games] = await pool.query("select * from games where id = ?", [id]);
    //если массив пустой(не нашли игру)
    if (!games.length) {
        return res.status(404).json({ error: "Игра не найдена" });
    }
    return res.json(games[0]);
});

//добавление игры
app.post("/api/games", async (req, res) => {
    //получаем данные игры из тела запроса
    const { title, publisher, genre, rating, year } = req.body;
    if (!title || !genre || !publisher || !rating || !year) {
        return res.status(400).json({
            error: "Название, издатель, жанр, рейтинг или год выхода игры не переданы",
        });
    }
    const [result] = await pool.query(
        "insert into games(title, publisher, genre, rating, year) values(?,?,?,?,?)",
        [title, publisher, genre, rating, year],
    );
    console.log(result);
    //находим игру по id добавленной записи
    const [games] = await pool.query("select * from games where id = ?", [
        result.insertId,
    ]);
    return res.status(201).json(games[0]);
});

//единый обработчик ошибок
app.use((err, req, res, next) => {
    console.error(err);
    return res
        .status(err.status || 500)
        .json({ error: err.message || "Внутренняя ошибка сервера" });
});

(async () => {
    try {
        //проверка коннекта к БД
        await waitForDb();
        //после успешного коннекта запуск сервера
        app.listen(PORT, () => console.log(`Сервер запущен на порту ${PORT}`));
    } catch (error) {
        console.error("Невозможно запустить сервер: ", error);
        //остановка приложения
        process.exit(1);
    }
})();
