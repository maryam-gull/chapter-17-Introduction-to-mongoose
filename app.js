const path = require('path');
const express = require('express');

// Local Modules
const storeRouter = require("./routes/storeRouter");
const hostRouter = require("./routes/hostRouter");
const rootDir = require("./utils/pathUtil");
const errorsController = require("./controllers/errors");
// Naya code (Brackets ke sath)
const { mongoConnect } = require("./utils/databaseUtil");
const app = express();

app.set('view engine', 'ejs');
app.set('views', 'views');

app.use(express.urlencoded({ extended: true }));
app.use(storeRouter);
app.use("/host", hostRouter);
app.use(express.static(path.join(rootDir, 'public')));

app.use(errorsController.pageNotFound);



const PORT = 3001; // 3000 ko badal kar 3001 kar dein

mongoConnect(() => {
  console.log("MongoDB connection established, starting server...");
  app.listen(PORT, () => {
    console.log(`Server running on address http://localhost:${PORT}`);
  });
});