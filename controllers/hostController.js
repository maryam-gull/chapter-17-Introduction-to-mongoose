const Home = require("../models/home");

exports.getAddHome = (req, res, next) => {
  res.render("host/edit-home", {
    pageTitle: "Add Home to airbnb",
    currentPage: "addHome",
    editing: false,
  });
};

exports.getEditHome = (req, res, next) => {
  const homeId = req.params.homeId;
  const editing = req.query.editing === 'true';

  Home.findById(homeId).then(home => {
    if (!home) {
      console.log("Home not found for editing.");
      return res.redirect("/host/host-home-list");
    }

    console.log(homeId, editing, home);
    res.render("host/edit-home", {
      home: home,
      pageTitle: "Edit your Home",
      currentPage: "host-homes",
      editing: editing,
    });
  });
};

exports.getHostHomes = (req, res, next) => {
  Home.fetchAll().then(registeredHomes => {
    res.render("host/host-home-list", {
      registeredHomes: registeredHomes,
      pageTitle: "Host Homes List",
      currentPage: "host-homes",
    })
  });
};

// exports.postAddHome = (req, res, next) => {
//   const { houseName, price, location, rating, photoUrl, description } = req.body;
//   const home = new Home(houseName, price, location, rating, photoUrl, description);
//   home.save().then(() => {
//     console.log('Home Saved successfully');
//   });

//   res.redirect("/host/host-home-list");
// };
exports.postAddHome = (req, res, next) => {
  const { houseName, price, location, rating, imageUrl, description } = req.body;

  const home = new Home(houseName, price, location, rating, imageUrl, description);

  home.save().then(() => {
    console.log("Home Saved successfully");
    res.redirect("/host/host-home-list"); // move inside
  });
};
exports.postEditHome = (req, res, next) => {
  const { id, houseName, price, location, rating, imageUrl, description } = req.body;
  const home = new Home(houseName, price, location, rating, imageUrl, description, id);
  home.save();
  res.redirect("/host/host-home-list");
};

exports.postDeleteHome = (req, res, next) => {
  const homeId = req.params.homeId;

  console.log("Delete ID:", homeId);

  Home.deleteById(homeId)
    .then(() => {
      console.log("Redirecting after delete");
      res.redirect("/host/host-home-list");
    })
    .catch(error => {
      console.log("Error while deleting:", error);
    });
};