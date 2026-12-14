const express = require("express");
const app = express();
const port = 8080;
const path = require("path");
const crypto = require("crypto");
const methodOverride = require("method-override");

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(
  express.static(path.join(__dirname, "styling(all css files are here)")),
);
app.use(express.static(path.join(__dirname, "jsfiles")));

let user;

let database = {
  Ashis: {
    id: crypto.randomUUID(),
    username: "Ashis",
    tasks: {
      work: { Pending: [], Inprogress: [], Completed: [] },
      personal: { Pending: [], Inprogress: [], Completed: [] },
      learning: { Pending: [], Inprogress: [], Completed: [] },
      fitness: { Pending: [], Inprogress: [], Completed: [] },
      others: { Pending: [], Inprogress: [], Completed: [] },
    },
  },
  Kajal: {
    id: crypto.randomUUID(),
    username: "Kajal",
    tasks: {
      work: { Pending: [], Inprogress: [], Completed: [] },
      personal: { Pending: [], Inprogress: [], Completed: [] },
      learning: { Pending: [], Inprogress: [], Completed: [] },
      fitness: { Pending: [], Inprogress: [], Completed: [] },
      others: { Pending: [], Inprogress: [], Completed: [] },
    },
  },
  Kalpana: {
    id: crypto.randomUUID(),
    username: "Kalpana",
    tasks: {
      work: { Pending: [], Inprogress: [], Completed: [] },
      personal: { Pending: [], Inprogress: [], Completed: [] },
      learning: { Pending: [], Inprogress: [], Completed: [] },
      fitness: { Pending: [], Inprogress: [], Completed: [] },
      others: { Pending: [], Inprogress: [], Completed: [] },
    },
  },
};

const validCategories = ["work", "personal", "learning", "fitness", "others"];

// Ignore automatic browser favicon requests
app.get("/favicon.ico", (req, res) => res.status(204).end());

// Root route redirects to login page
app.get("/", (req, res) => {
  res.redirect("/login");
});

app.get("/login", (req, res) => {
  res.render("loginpage.ejs");
});

app.post("/dashboard", (req, res) => {
  let { username } = req.body;
  user = database[username];
  if (user) {
    res.render("dashboard.ejs", { user });
  } else {
    database = {
      ...database,
      [username]: {
        id: crypto.randomUUID(),
        username: username,
        tasks: {
          work: { Pending: [], Inprogress: [], Completed: [] },
          personal: { Pending: [], Inprogress: [], Completed: [] },
          learning: { Pending: [], Inprogress: [], Completed: [] },
          fitness: { Pending: [], Inprogress: [], Completed: [] },
          others: { Pending: [], Inprogress: [], Completed: [] },
        },
      },
    };
    user = database[username];
    res.render("dashboard.ejs", { user });
  }
});

app.get("/dashboard", (req, res) => {
  if (!user) return res.redirect("/login");
  res.render("dashboard.ejs", { user });
});

app.get("/alltasks", (req, res) => {
  if (!user) return res.redirect("/login");
  res.render("alltasks.ejs", { user });
});

app.get("/:category", (req, res) => {
  let category = req.params.category;
  if (!validCategories.includes(category)) {
    return res.status(404).send("Page not found");
  }
  if (!user) return res.redirect("/login");
  let filter = req.query.status || "All";
  res.render(`${category}tasks.ejs`, { user, filter });
});

app.post("/:category", (req, res) => {
  let category = req.params.category;
  if (!validCategories.includes(category) || !user) {
    return res.redirect("/login");
  }
  user.tasks[category].Pending.push(req.body.newtask);
  res.redirect(`/${category}`);
});

app.post("/:category/status/:currentStatus/:newStatus/:index", (req, res) => {
  let { currentStatus, newStatus, index, category } = req.params;
  if (!validCategories.includes(category) || !user) {
    return res.redirect("/login");
  }
  let task = user.tasks[category][currentStatus].splice(index, 1)[0];
  if (task) {
    user.tasks[category][newStatus].push(task);
  }
  res.redirect(`/${category}`);
});

app.post("/:category/delete/:status/:index", (req, res) => {
  let { status, index, category } = req.params;
  if (!validCategories.includes(category) || !user) {
    return res.redirect("/login");
  }
  user.tasks[category][status].splice(index, 1);
  res.redirect(`/${category}`);
});

if (require.main === module) {
  app.listen(port, () => {
    console.log("app is listening");
  });
}

module.exports = app;
