const express = require("express");
const app = express();
const cors = require("cors");
const connectDB = require("./Components/Config/dbConnect");
const userRouter = require("./Components/Router/userRouter");
const contactRouter = require("./Components/Router/contactRouter");

connectDB(); // Connect to MongoDB

app.use(cors());
app.use(express.json());
app.use("/api/users", userRouter);
app.use("/api/contacts", contactRouter);
app.use(express.urlencoded({ extended: true }));

app.listen(8000, (error) => {
  if (error) {
    console.log("Error starting server!", error);
    process.exit(1);
  }
  console.log("Server is running at port: ", 8000);
});

app.get("/", (request, response) => {
  response
    .status(200)
    .send(
      "Hello world! \nIf you wanted a different response, maybe check the URL.",
    );
});

app.post("/greetings", (request, response) => {
  const { name, course, section } = request.body;
  response.status(200).json({
    name: name,
    course: course,
    section: section,
    message: `Hello ${name}! Welcome to ${course} course and you are in ${section}!`,
  });
});
