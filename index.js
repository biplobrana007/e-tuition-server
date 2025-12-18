const express = require("express");
const app = express();
const cors = require("cors");
require("dotenv").config();
const port = process.env.PORT || 5000;
const { MongoClient, ServerApiVersion } = require("mongodb");

//midleware
app.use(express.json());
app.use(cors());

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@aimodelcluster.xnrsyug.mongodb.net/?appName=AiModelCluster`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();

    const db = client.db("e_tuitionbd_db");
    const tuitionCollection = db.collection("tuitions");

    // tuition api
    app.get("/tuitions", async (req, res) => {
      const query = {};
      const { email } = req.query;
      // /tuitions?email=""
      if (email) {
        query.email = email;
      }
      const cursor = tuitionCollection.find(query);
      const result = await cursor.toArray();
      res.send(result);
    });

    app.post("/tuitions", async (req, res) => {
      const tuition = req.body;
      const result = await tuitionCollection.insertOne(tuition);
      res.send(result);
    });

    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);

app.get("/", (req, res) => {
  res.send("e-tutionBD");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
