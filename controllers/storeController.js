const Home = require("../models/home");
const Favourite = require("../models/favourite");

exports.getIndex = (req, res, next) => {
  Home.fetchAll()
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
  Home.fetchAll()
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
  Favourite.getFavourites().then((favourites) => {
    favourites = favourites.map(fav => fav.homeId); // Extract homeIds from favourite objects
    Home.fetchAll().then((registeredHomes) => {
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
  const fav = new  Favourite(homeId);
  console.log("Home ID to be added to favourites:", homeId);
  fav.save().then((result) => {
    console.log("Home added to favourites successfully", result);
  }).catch(err => {
       console.log("Error while marking favourite ",error);

  }).finally(() => {
        res.redirect("/favourites");
  }
    )

};
exports.postRemoveFromFavourite = (req, res, next) => {
  const homeId = req.params.homeId;

  Favourite.deleteById(homeId)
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