const { MongoClient, ServerApiVersion } = require('mongodb');
const uri = process.env.URI;
// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

//connect with certain collection

export function connectCollection (XYZcollection){
    const database = process.env.DB_Name;
    return client.db(database).collection(XYZcollection);


}