const dns = require("node:dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const dontenv = require('dotenv')
const express = require('express')
// eiline ta thik eitai likte hobe 
dontenv.config()
const cors = require('cors')
const app = express()
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
// const PORT = process.env.PORT
const uri = process.env.MONGODB

app.use(cors())
app.use(express.json())

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    await client.connect();

    const db = client.db('wanderlust')
    const destinationCallection = db.collection('destination')
    const bookingsCallection = db.collection('booking')

    app.get('/destination',async(req, res)=>{
        const result = await destinationCallection.find().toArray()
        res.json(result)
    })
    app.get('/destination/:id',async(req, res)=>{
        const {id} = req.params
        const result = await destinationCallection.findOne({_id: new ObjectId(id)})
        res.json(result)
    })
    app.delete('/destination/:id',async(req, res)=>{
        const {id} = req.params
        const result = await destinationCallection.deleteOne({_id: new ObjectId(id)})
        res.json(result)
    })
    app.patch('/destination/:id',async(req, res)=>{
        const {id} = req.params
        const update = req.body
        const result = await destinationCallection.updateOne(
            {_id: new ObjectId(id)},
            {$set: update}
        )
        res.json(result)
    })
    app.post('/destination', async(req, res)=>{
        const destinationData = req.body
        console.log(destinationData)
        const result = await destinationCallection.insertOne(destinationData)
        res.json(result)
    })
    app.post('/booking',async(req, res)=>{
      const bookingData = req.body
      const result = await bookingsCallection.insertOne(bookingData)
      res.json(result)
    })

    app.delete('/booking/:bookingId', async(req, res)=>{
      const {bookingId} = req.params;
      const result = await bookingsCallection.deleteOne({_id: new ObjectId(bookingId)})
      res.json(result)
    })
    // my Booking 
    app.get('/booking/:userId',async(req, res)=>{
    const {userId} = req.params;
    const result = await bookingsCallection.find({userId:userId}).toArray()
    res.json(result)
    })



    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // await client.close();
  }
}
run().catch(console.dir);

app.get("/", (req, res) => {
  res.send("Server running");
});
app.listen(5000, (req, res)=>{
    console.log('server running 5000')
})