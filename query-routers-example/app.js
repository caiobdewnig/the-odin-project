const express = require("express");
const app = express();

// Importa os "síndicos" (routers)
const bookRouter = require("./routes/bookRouter");
const authorRouter = require("./routes/authorRouter");

// Aponta quem cuida de cada bloco
app.use("/books", bookRouter);     // tudo que começar com /books vai pro bookRouter
app.use("/authors", authorRouter); // tudo que começar com /authors vai pro authorRouter

// Rotinha raiz (sem router)
app.get("/", (req, res) => {
  res.send("🐟 PEIXINHO DANDO AS BOAS-VINDAS AO SEU SERVIDOR EXPRESS");
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
