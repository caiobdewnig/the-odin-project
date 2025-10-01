// app.js

const express = require('express');
const app = express();
const port = 420;

// Lógica do roteador que estava aqui
const { Router } = require("express");
const { getAuthorById } = require('./controllers/authorController');

/* Test
function middleware1(req, res, next) {
  console.log("Middleware 1"); // Pass control to the next middleware
};

function middleware2(req, res, next) {
  console.log("Middleware 2");
  res.send("Response from Middleware 2");
  // request-response cycle ends here
};

function middleware3(req, res, next) {
  console.log("Middleware 3");
  res.send("Response from Middleware 3");
};

app.use(middleware1);
app.use(middleware2);
app.use(middleware3);
*/


const authorRouter = Router();

authorRouter.get("/:authorId", getAuthorById);


// Registrando o roteador na aplicação principal
app.use('/', authorRouter);



// --- Error handling middleware ---
// Every thrown error in the application or the previous middleware function calling `next` with an error as an argument will eventually go to this middleware function
app.use((req, res, next) => {
  throw new Error("OH NO!");
  // or next(new Error("OH NO!"));
});

app.use((err, req, res, next) => {
  console.error(err);
  // We can now specify the `err.statusCode` that exists in our custom error class and if it does not exist it's probably an internal server error
  res.status(err.statusCode || 500).send(err.message);
});
// ----------------------------------





app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});