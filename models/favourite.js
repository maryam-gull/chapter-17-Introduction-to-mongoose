

const { getDb } = require("../utils/databaseUtil");
module.exports = class Favourite {
    constructor( homeId) {
      this.homeId = homeId;
     
    }
  
   save() {
  const db = getDb();

  return db.collection("favourites")
    .findOne({ homeId: this.homeId })
    .then(existing => {
      if (existing) {
        return Promise.resolve("Already in favourites");
      }
      return db.collection("favourites").insertOne(this);
    });
}


  static getFavourites() {
     const db = getDb();
    return db.collection('favourites')
      .find()
      .toArray() 
   
  }

  static deleteById(delHomeId) {
  const db = getDb();
  return db.collection("favourites")
    .deleteOne({ homeId: delHomeId })
      .then(result => {
        console.log("Favourite deleted successfully", result);
        callback(null); // No error
      })
      .catch(err => {
        console.log("Error while deleting favourite", err);
        callback(err); // Pass the error to the callback
      });
   
  }
};