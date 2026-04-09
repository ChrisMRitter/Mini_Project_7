// usually we put these commands at the top of file
const { validateCourse } = require("./validations");

// basic crud api
const express = require("express");
const app = express();
app.use(express.json()); // middleware, help parse json data

const port = process.env.PORT || 3000; // use local port 3001 or any other port set by your environment

app.get("/", async (req, res) => {
  res.send("Backend Basics...");
});

// inside index.js
// before app.get(...)
const courses = [
  {
    id: 1,
    name: "SWE",
    enrollment: 20,
  },
  {
    id: 2,
    name: "FP",
    enrollment: 10,
  },
  {
    id: 3,
    name: "Python",
    enrollment: 30,
  },
];

// in the same index.js file
app.get("/api/courses", async (req, res) => {
  res.send(courses);
});

app.get("/api/courses/:id", async (req, res) => {
  const course = courses.find((c) => c.id === parseInt(req.params.id));
  if (!course) res.status(404).send("Course does not exist...");
  else res.send(course);
});

app.post("/api/courses", async (req, res) => {
  const { error, value } = validateCourse(req.body);

  if (error) {
    return res.status(400).send(error.message);
  } else {
    const newCourse = {
      id: courses.length + 1,
      name: value.name,
      enrollment: value.enrollment,
    };
    courses.push(newCourse); // add to the course list
    return res.send(newCourse); //convention, return the new object
  }
});

app.put("/api/courses/:id", async (req, res) => {
  //step 1: look up the course, if not found return 404, resource not found
  //step2: validate and return 400 if the input is not in good shape
  // step3: if no error, then update the course and return the updated course in the response with proper status
  const course = courses.find((c) => c.id === parseInt(req.params.id));
  if (!course) return res.status(404).send("Course does not exist...");

  const { error, value } = validateCourse(req.body);
  if (error) return res.status(400).send(error.message);

  course.name = value.name;
  course.enrollment = value.enrollment;

  return res.send(course);
});

app.delete("/api/courses/:id", async (req, res) => {
  // look up the course
  // if it doesn't exist, return 404
  // otherwise delete and return appropriate message
  const courseIndex = courses.findIndex((c) => c.id === parseInt(req.params.id));
  if (courseIndex === -1) return res.status(404).send("Course does not exist...");

  const deletedCourse = courses.splice(courseIndex, 1)[0];
  return res.send(deletedCourse);
});

app.listen(port, () => console.log(`Listening on port: ${port}`));
