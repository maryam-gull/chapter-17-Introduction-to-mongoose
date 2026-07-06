const mongo = require('mongodb');
const MongoClient = mongo.MongoClient;

const MONGO_URL = "mongodb://maryamkhandeveloper:maryamdeveloper1122%40@ac-lzhwlmb-shard-00-00.rpkpspd.mongodb.net:27017,ac-lzhwlmb-shard-00-01.rpkpspd.mongodb.net:27017,ac-lzhwlmb-shard-00-02.rpkpspd.mongodb.net:27017/?ssl=true&replicaSet=atlas-bb1y19-shard-0&authSource=admin&appName=completeCoding";

let _db; // Database instance hold karne ke liye variable

const mongoConnect = (callback) => {
  MongoClient.connect(MONGO_URL)
    .then(client => {
      console.log('MongoDB Client Connected successfully!');
      _db = client.db('airbnb'); // Database reference save kar liya
      callback();
    })
    .catch(error => {
      console.error('Error connecting to MongoDB:', error);
      throw error;
    });
};

const getDb = () => {
  if (_db) {
    return _db;
  }
  throw 'No database found!';
};

exports.mongoConnect = mongoConnect;
exports.getDb = getDb;