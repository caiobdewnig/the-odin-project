const { Router } = require("express");
const authorRouter = Router();

// GET /authors
authorRouter.get("/", (req, res) => {
  res.send("📝 LISTA DE AUTORES MAIS GOSTOSOS DO AQUÁRIO");
});

// GET /authors/:authorId
authorRouter.get("/:authorId", (req, res) => {
  const { authorId } = req.params;
  res.send(`🧑‍💻 ESSE É O AUTOR DE ID ${authorId}`);
});

module.exports = authorRouter;
