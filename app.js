const express = require("express");
const { connectDb } = require("./db");
const router = require("./router/userRouter");
const session = require("express-session");
const methodOverride = require("method-override");
const b_route = require("./router/blogRouter");

const app = express();
connectDb();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");

app.use(
  session({
    secret: "texfg",
    resave: false,
    saveUninitialized: false,
  }),
);

app.use(methodOverride("_method"))

app.use("/", router);
app.use("/", b_route);

app.listen(3000, () => {
  console.log("runningg");
});
