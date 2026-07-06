const { getDb } = require('../utils/databaseUtil');
const mongo = require('mongodb');

module.exports = class Home {
  constructor(houseName, price, location, rating, imageUrl, description, id) {
    this.houseName = houseName;
    this.price = price;
    this.location = location;
    this.rating = rating;
    this.imageUrl = imageUrl;
    this.description = description;
    this._id = id ? new mongo.ObjectId(id) : null; // MongoDB Object ID format
  }

  save() {
    const db = getDb();
    let dbOp;

    if (this._id) {
      const updateFeilds = {
        houseName: this.houseName,
        price: this.price,
        location: this.location,
        rating: this.rating,
        imageUrl: this.imageUrl,
        description: this.description
      };
      // Agar ID pehle se hai to update karein
      dbOp = db.collection('homes').updateOne({ _id: this._id }, { $set: updateFeilds });
    } else {
      // Naya document insert karein
      dbOp = db.collection('homes').insertOne(this);
    }

    return dbOp
      .then(result => console.log("Save/Update Result:", result))
      .catch(err => console.log(err));
  }

  static fetchAll() {
    const db = getDb();
    return db.collection('homes')
      .find()
      .toArray() 
      .then(homes => {
        return homes;
      })
      .catch(err => console.log(err));
  }

  static findById(homeId) {
    const db = getDb();
    return db.collection('homes')
      .find({ _id: new mongo.ObjectId (String(homeId) )})
      .next() // Single object nikalne ke liye
      // .then(home => {
      //   return home;
    //  })
      //.catch(err => console.log(err));
  }

  static deleteById(homeId) {
  const db = getDb();

  return db.collection("homes")
    .deleteOne({ _id: new mongo.ObjectId(homeId) })
    .then(result => {
      console.log("Deleted successfully");
      return result;
    })
    .catch(err => {
      console.log("Delete error:", err);
      throw err;
    });
}
};