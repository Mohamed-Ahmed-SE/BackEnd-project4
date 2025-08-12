const mongodb = require("mongodb");

const MongoClient = mongodb.MongoClient;
const url = "mongodb://localhost:27017";
const dbName = "mydatabase";

MongoClient.connect(url, (error, res) => {
  if (error) {
    console.error("Failed to connect to the database:", error);
    return;
  }
  console.log("Connected successfully to the database");

  const db = res.db(dbName);


  db.collection("Users").insertOne(
    {
      name: "John Doe",
      age: 30,
      email: "electricgamer@gmail.com",
    },
    (error, result) => {
      if (error) {
        console.error("Failed to insert document:", error);
      }
      console.log("Document inserted successfully:", result.insertedId);
    }
  );

  db.collection("Users").insertOne(
    {
      name: "Mohamed",
      age: 55,
      email: "mohamed@gmail.com",
    },
    (error, result) => {
      if (error) {
        console.error("Failed to insert document:", error);
      }
      console.log("Document inserted successfully:", result.insertedId);
    }
  );

  db.collection("Users").insertMany(
    [
      { name: "Liam Carter", age: 27, email: "liam.carter@example.com" },
      { name: "Ava Johnson", age: 27, email: "ava.johnson@example.com" },
      { name: "Ethan Brown", age: 27, email: "ethan.brown@example.com" },
      { name: "Olivia Smith", age: 27, email: "olivia.smith@example.com" },
      { name: "Noah Williams", age: 27, email: "noah.williams@example.com" },
      { name: "Sophia Davis", age: 30, email: "sophia.davis@example.com" },
      { name: "Mason Miller", age: 35, email: "mason.miller@example.com" },
      {
        name: "Isabella Wilson",
        age: 40,
        email: "isabella.wilson@example.com",
      },
      { name: "Lucas Taylor", age: 45, email: "lucas.taylor@example.com" },
      {
        name: "Amelia Martinez",
        age: 50,
        email: "amelia.martinez@example.com",
      },
    ],
    (error, result) => {
      if (error) {
        console.error("Failed to insert documents:", error);
        return;
      }
      console.log("Documents inserted successfully:", result.insertedCount);
    }
  );


  setTimeout(() => {
    db.collection("Users").updateMany(
      {},
      { $inc: { age: 10 } },
      (error, result) => {
        if (error) {
          console.error("Failed to update document:", error);
          return;
        }
        console.log("Document updated successfully:", result.modifiedCount);
      }
    );
  }, 1000); 

  db.collection("Users")
    .find({ age: 27 })
    .toArray((error, users) => {
      if (error) {
        console.error("Failed to retrieve documents:", error);
        return;
      }
      console.log("Retrieved documents:", users);
    });

  db.collection("Users")
    .find({ age: 27 })
    .limit(3)
    .toArray((error, users) => {
      if (error) {
        console.error("Failed to retrieve documents:", error);
        return;
      }
      console.log("Retrieved documents:", users);
    });

  db.collection("Users").updateOne({ _id: mongodb.ObjectId("689baf86ebe386929dde073c") }, 
    { 
    $set: { name: "hany" },
    $inc: { age: 1 }
     }, 
    (error, result) => {
      if (error) {
        console.error("Failed to update document:", error);
        return;
      }
      console.log("Document updated successfully:", result.modifiedCount);
    }
  );

    db.collection("Users").updateOne({ _id: mongodb.ObjectId("689baf86ebe386929dde073d") }, 
    { 
    $set: { name: "hamdy" },
    $inc: { age: 1 }
     }, 
    (error, result) => {
      if (error) {
        console.error("Failed to update document:", error);
        return;
      }
      console.log("Document updated successfully:", result.modifiedCount);
    }
  );

    db.collection("Users").updateOne({ _id: mongodb.ObjectId("689baf86ebe386929dde073e") }, 
    { 
    $set: { name:"essam" },
    $inc: { age: 1 }
     }, 
    (error, result) => {
      if (error) {
        console.error("Failed to update document:", error);
        return;
      }
      console.log("Document updated successfully:", result.modifiedCount);
    }
  );

    db.collection("Users").updateOne({ _id: mongodb.ObjectId("689baf86ebe386929dde073f") }, 
    { 
    $set: { name: "bigshow"},
    $inc: { age: 1 }
     }, 
    (error, result) => {
      if (error) {
        console.error("Failed to update document:", error);
        return;
      }
      console.log("Document updated successfully:", result.modifiedCount);
    }
  );

db.collection("Users").deleteMany({ age: 47 }, (error, result) => {
  if (error) {
    console.error("Failed to delete documents:", error);
    return;
  }
  console.log("Documents deleted successfully:", result.deletedCount);
})

});
