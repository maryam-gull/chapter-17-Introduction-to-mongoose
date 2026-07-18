const path = require('path');
const express = require('express');

// Local Modules
const storeRouter = require("./routes/storeRouter");
const hostRouter = require("./routes/hostRouter");
const rootDir = require("./utils/pathUtil");
const errorsController = require("./controllers/errors");
const mongoose = require('mongoose');

const app = express();

app.set('view engine', 'ejs');
app.set('views', 'views');

app.use(express.urlencoded({ extended: true }));
app.use(storeRouter);
app.use("/host", hostRouter);
app.use(express.static(path.join(rootDir, 'public')));

app.use(errorsController.pageNotFound);



const PORT = 3001;



const DB_PATH =
"mongodb://maryamkhandeveloper:maryamdeveloper1122%40@ac-lzhwlmb-shard-00-00.rpkpspd.mongodb.net:27017,ac-lzhwlmb-shard-00-01.rpkpspd.mongodb.net:27017,ac-lzhwlmb-shard-00-02.rpkpspd.mongodb.net:27017/airbnb?ssl=true&replicaSet=atlas-bb1y19-shard-0&authSource=admin&appName=completeCoding";

mongoose.connect(DB_PATH)
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.log(err);
  });