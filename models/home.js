const mongoose = require('mongoose');
const Favourite = require('./favourite');

const homeSchema = new mongoose.Schema({
  houseName: { type: String, required: true },
  price: { type: Number, required: true },
  location: { type: String, required: true },
  rating: { type: Number, required: true },
  imageUrl: { type: String, },
  description: { type: String, }
});
homeSchema.pre('findOneAndDelete', async function (next) {
  const homeId = this.getQuery()._id;
  await Favourite.deleteMany({ homeId: homeId });
  next();
});
  
module.exports = mongoose.model('Home', homeSchema);
