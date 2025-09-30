const { Router } = require("express");
const bookRouter = Router();

// GET /books
bookRouter.get("/", (req, res) => {
  res.send("📚 TODOS OS LIVROS DO PEIXINHO");
});

// GET /books/:bookId
bookRouter.get("/:bookId", (req, res) => {
  const { bookId } = req.params;
  res.send(`📖 LIVRO DE ID ${bookId} FOI PESCADO PELO PEIXINHO`);
});

// GET /books/:bookId/reviews?sort=likes
bookRouter.get("/:bookId/reviews", (req, res) => {
  const { bookId } = req.params;
  const { sort } = req.query; // aqui entram os "query params"
  res.send(`💬 REVIEWS DO LIVRO ${bookId} ORDENADOS POR: ${sort || "nenhum"}`);
});

module.exports = bookRouter;
