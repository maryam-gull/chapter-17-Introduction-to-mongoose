const Home = require("../models/home");
const Favourite = require("../models/favourite");

exports.getIndex = (req, res, next) => {
  Home.find()
    .then((registeredHomes) => { 
      console.log(registeredHomes); 
      res.render("store/index", {
        registeredHomes: registeredHomes,
        pageTitle: "airbnb Home",
        currentPage: "index",
      });
    })
    .catch(err => console.log(err));
};
exports.getHomes = (req, res, next) => {
  Home.find()
    .then((registeredHomes) => {
      res.render("store/home-list", {
        registeredHomes: registeredHomes,
        pageTitle: "Homes List",
        currentPage: "Home",
      });
    })
    .catch(err => console.log(err));
};
exports.getBookings = (req, res, next) => {
  res.render("store/bookings", {
    pageTitle: "My Bookings",
    currentPage: "bookings",
  })
};

exports.getFavouriteList = (req, res, next) => {
  Favourite.find()
  populate('homeId')
  .then((favourites) => {
    favourites = favourites.map(fav => fav.homeId.toString()); 
    Home.find().then((registeredHomes) => {
      console.log("Favourites:", favourites, "Registered Homes:", registeredHomes);
      const favouriteHomes = registeredHomes.filter((home) =>
        favourites.includes(home._id.toString())
      );
      res.render("store/favourite-list", {
        favouriteHomes: favouriteHomes,
        pageTitle: "My Favourites",
        currentPage: "favourites",
      });
    });
  });
};
 
exports.postAddToFavourite = (req, res, next) => {
  const homeId = req.body.homeId;
  Favourite.findOne({ homeId: homeId }).then((existingFavourite) => {
    if (existingFavourite) {
      console.log("Home is already in favourites.");
      return res.redirect("/favourites");
    } else {
    fav = new Favourite({ homeId: homeId });
    fav.save().then((result) => {
      console.log("Home added to favourites successfully", result);
      res.redirect("/favourites");
    }).catch(err => {
      console.log("Error while marking favourite ", err);
      res.redirect("/favourites");
    });
  } 
  })
};


  
exports.postRemoveFromFavourite = (req, res, next) => {
  const homeId = req.params.homeId;

  Favourite.findOneAndDelete({ homeId: homeId })
    .then(() => {
      console.log("Favourite deleted successfully");
      res.redirect("/favourites");
    })
    .catch(err => {
      console.log("Error while deleting favourite", err);
      res.redirect("/favourites");
    });
};

// exports.getHomeDetails = (req, res, next) => {
//   const homeId = req.params.homeId;
  
//   Home.findById(homeId)
//     .then((home) => {
//       if (!home) {
//         console.log("Home not found for ID:", homeId);
//         return res.redirect("/homes");
//       } 
      
//     res.render("store/home-detail", {
//   home: home,
//   pageTitle: "Home Details",
//   currentPage: "home-detail",
// });
//     })
//     .catch(err => console.log(err));
// };

  
 
exports.getHomeDetails = (req, res, next) => {
  const homeId = req.params.homeId;

  console.log("Home ID:", homeId);

  Home.findById(homeId)
    .then(home => {
      console.log("Home:", home);

      if (!home) {
        return res.redirect("/homes");
      }

      res.render("store/home-detail", {
        home,
        pageTitle: "Home Details",
        currentPage: "home-detail",
      });
    })
    .catch(err => console.log(err));
};