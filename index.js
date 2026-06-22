// require("dotenv").config();
// const express = require("express");
// const cors = require("cors");
// const app = express();
// const { MongoClient, ServerApiVersion } = require("mongodb");
// const port = process.env.PORT || 3000;

// // Middleware
// app.use(express.json());
// app.use(cors());

// // MongoBD user name and password
// const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.mulyrzf.mongodb.net/?appName=Cluster0`;

// const client = new MongoClient(uri, {
//   serverApi: {
//     version: ServerApiVersion.v1,
//     strict: true,
//     deprecationErrors: true,
//   },
// });

// // ssssssssssss
// async function run() {
//   try {
//     // await client.connect();
//     await client.db("foods_order_system");
//     const usersCollection = db.collection("users");
//   } catch (error) {
//     console.log(error);
//   }
// }
// run().catch(console.dir);

// app.get("/", (req, res) => {
//   res.send("Foods ordering system backend running...");
// });

// // for the post
// app.post("/users", async (req, res) => {
//   try {
//     const user = req.body;

//     const result = await client
//       .db("foods_ordering_system")
//       .collection("users")
//       .insertOne(user);

//     res.send({
//       success: true,
//       insertedId: result.insertedId,
//     });
//   } catch (err) {
//     res.status(500).send({ error: err.message });
//   }
// });
// app.listen(port, () => {
//   console.log(`Server running on port ${port}`);
// });
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const app = express();
const { MongoClient, ServerApiVersion } = require("mongodb");

const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(cors());

// MongoDB URI
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.mulyrzf.mongodb.net/?appName=Cluster0`;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

// connect DB
async function run() {
  try {
    await client.connect();

    const db = client.db("foods_ordering_system");
    const usersCollection = db.collection("users");
  } catch (error) {
    console.log(error);
  }
}

run();

// home route
app.get("/", (req, res) => {
  res.send("Foods ordering system backend running...");
});

// POST API
app.post("/users", async (req, res) => {
  const user = req.body;

  const result = await client
    .db("foods_ordering_system")
    .collection("users")
    .insertOne(user);

  res.send({
    success: true,
    insertedId: result.insertedId,
  });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
