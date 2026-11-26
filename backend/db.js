const mysql = require("mysql2/promise");

//пул подключений
const pool = mysql.createPool({
    host: process.env.DB_HOST || "mysql",
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || "appuser",
    password: process.env.DB_PASSWORD || "apppassword",
    database: process.env.DB_NAME || "gamesdb",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
});

//повтор подключения к СУБД
async function waitForDb(retries = 15, delayMs = 2000) {
    for (let i = 1; i <= retries; i++) {
        try {
            //получаем подключение из пула
            const conn = await pool.getConnection();
            //пингуем(передаем пакеты, проверяем подключение)
            await conn.ping();
            //после успешного пинга освобождаем подключение, оно возвращается в пул
            conn.release();
            console.log("MySQL ready");
            //прекращаем выполнение метода
            return;
        } catch (error) {
            console.log(
                `MySQL not ready (${i}/${retries}): ${error.code || error.message}`,
            );
        }
    }
    //если за все попытки подключиться не удалось - выкидываем исключение
    throw new Error("MySQL is unreachable");
}

module.exports = { pool, waitForDb };