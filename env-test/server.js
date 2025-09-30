const express = require("express");
const dotenv = require("dotenv");

dotenv.config();
const app = express();
const port = 3000;

app.get("/", (req, res) => {
    res.send( "Minha chave API super secreta:" + " " + process.env.CHAVE_MTO_SECRETA);
});


app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`)});