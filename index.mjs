import express from "express";
import mysql from "mysql2/promise";

const app = express();
const port = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.use(express.static("public"));

const conn = await mysql.createPool({
  host: "alv4v3hlsipxnujn.cbetxkdyhwsb.us-east-1.rds.amazonaws.com",
  user: "p4ti31j0y7m9uzh7",
  password: "gc2ujbkwdzz2dphf",
  database: "fun3yxubd15h9cpc",
  port: 3306,
  connectionLimit: 5
});

app.get("/", async (req, res) => {
  const authorSql = `
    SELECT authorId, firstName, lastName
    FROM q_authors
    ORDER BY lastName, firstName
  `;

  const categorySql = `
    SELECT DISTINCT category
    FROM q_quotes
    ORDER BY category
  `;

  const [authors] = await conn.query(authorSql);
  const [categories] = await conn.query(categorySql);

  res.render("index", { authors, categories });
});

app.get("/searchByKeyword", async (req, res) => {
  const keyword = req.query.keyword;
  const searchValue = `%${keyword}%`;

  const sql = `
    SELECT quote, authorId, firstName, lastName
    FROM q_quotes
    NATURAL JOIN q_authors
    WHERE quote LIKE ?
  `;

  const [rows] = await conn.query(sql, [searchValue]);

  res.render("results", { quotes: rows });
});

app.get("/searchByAuthor", async (req, res) => {
  const authorId = req.query.authorId;

  const sql = `
    SELECT quote, authorId, firstName, lastName
    FROM q_quotes
    NATURAL JOIN q_authors
    WHERE authorId = ?
  `;

  const [rows] = await conn.query(sql, [authorId]);

  res.render("results", { quotes: rows });
});

app.get("/searchByCategory", async (req, res) => {
  const category = req.query.category;

  const sql = `
    SELECT quote, authorId, firstName, lastName
    FROM q_quotes
    NATURAL JOIN q_authors
    WHERE category = ?
  `;

  const [rows] = await conn.query(sql, [category]);

  res.render("results", { quotes: rows });
});

app.get("/dbTest", async (req, res) => {
  const sql = "SELECT NOW() AS currentTime";
  const [rows] = await conn.query(sql);

  res.send(rows);
});

app.get("/api/author/:id", async (req, res) => {
  const authorId = req.params.id;

  const sql = `
    SELECT *
    FROM q_authors
    WHERE authorId = ?
  `;

  const [rows] = await conn.query(sql, [authorId]);

  res.send(rows);
});

app.get("/searchByLikes", async (req, res) => {
  const minLikes = Number(req.query.minLikes);
  const maxLikes = Number(req.query.maxLikes);

  const sql = `
    SELECT quote, authorId, firstName, lastName, likes
    FROM q_quotes
    NATURAL JOIN q_authors
    WHERE likes BETWEEN ? AND ?
    ORDER BY likes DESC
  `;

  const [rows] = await conn.query(sql, [minLikes, maxLikes]);

  res.render("results", { quotes: rows });
});

app.listen(port, "0.0.0.0", () => {
  console.log(`Server running at http://localhost:${port}`);
});