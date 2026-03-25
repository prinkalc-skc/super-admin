const mysql = require("mysql2/promise");

export async function createHostelDB(dbName: string) {
  const connection = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "root",
    port: 3307,
  });

  await connection.query(`CREATE DATABASE \`${dbName}\``);

  console.log(`Database ${dbName} created`);

  await connection.end();
}

// module.exports = createHostelDB;