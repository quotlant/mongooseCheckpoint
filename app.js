// Load environment variables from .env file
// This line uses the dotenv package to read the MONGO_URI from the .env file
// Ensure .env contains MONGO_URI='your-mongodb-atlas-uri' with no spaces around the equals sign
require("dotenv").config();

// Import Mongoose library for MongoDB interaction
// Mongoose is an ODM (Object Data Modeling) library for MongoDB and Node.js
const mongoose = require("mongoose");

// Connect to MongoDB Atlas using the URI stored in the .env file
// The options useNewUrlParser and useUnifiedTopology ensure compatibility and proper connection handling
// .then() logs success, .catch() handles connection errors
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("Connected to MongoDB Atlas"))
  .catch((err) => console.error("Connection error:", err));

// Define the Person Schema
// This schema outlines the structure of the Person model with required and optional fields
// name is a required string, age is an optional number, favoriteFoods is an array of strings
const personSchema = new mongoose.Schema({
  name: { type: String, required: true }, // Name is mandatory
  age: Number, // Age is optional
  favoriteFoods: [String], // Array to store favorite foods, defaults to empty if not provided
});

// Create the Person model based on the schema
// The model name 'Person' will be mapped to 'people' collection in MongoDB (lowercase plural)
const Person = mongoose.model("Person", personSchema);

// Create and Save a Record
// Function to create a new Person instance and save it to the database
const createAndSavePerson = () => {
  const person = new Person({
    name: "John Doe", // Example name
    age: 25, // Example age
    favoriteFoods: ["pizza", "sushi"], // Example favorite foods array
  });

  // Save the person document with a callback for error handling and success
  // err contains any error, data is the saved document
  person.save((err, data) => {
    if (err) return console.error("Save error:", err); // Log error if save fails
    console.log("Saved person:", data); // Log the saved document on success
  });
};

// Create Many Records
// Function to create multiple Person instances using Model.create()
const createManyPeople = (arrayOfPeople) => {
  // arrayOfPeople is expected to be an array of objects conforming to the schema
  Person.create(arrayOfPeople, (err, data) => {
    if (err) return console.error("Create many error:", err); // Log error if creation fails
    console.log("Created many people:", data); // Log the created documents
  });
};

// Find All by Name
// Function to find all people with a specific name using Model.find()
const findPeopleByName = (personName) => {
  Person.find({ name: personName }, (err, data) => {
    if (err) return console.error("Find error:", err); // Log error if find fails
    console.log("People found by name:", data); // Log the matching documents
  });
};

// Find One by Food
// Function to find one person with a specific food in favoriteFoods using Model.findOne()
const findOneByFood = (food) => {
  Person.findOne({ favoriteFoods: food }, (err, data) => {
    if (err) return console.error("Find one error:", err); // Log error if find fails
    console.log("Person found by food:", data); // Log the matching document
  });
};

// Find by ID
// Function to find a person by their _id using Model.findById()
const findPersonById = (personId) => {
  Person.findById(personId, (err, data) => {
    if (err) return console.error("Find by ID error:", err); // Log error if find fails
    console.log("Person found by ID:", data); // Log the matching document
  });
};

// Update with Find, Edit, Save
// Function to find a person by _id, add 'hamburger' to favoriteFoods, and save
const updateFavoriteFood = (personId) => {
  Person.findById(personId, (err, person) => {
    if (err) return console.error("Find error:", err); // Log error if find fails
    if (!person) return console.log("Person not found"); // Check if person exists
    person.favoriteFoods.push("hamburger"); // Add hamburger to favorite foods
    person.save((err, data) => {
      if (err) return console.error("Save error:", err); // Log error if save fails
      console.log("Updated person:", data); // Log the updated document
    });
  });
};

// Update with findOneAndUpdate
// Function to find a person by name and update their age to 20
const updateAgeByName = (personName) => {
  Person.findOneAndUpdate(
    { name: personName }, // Search criteria
    { $set: { age: 20 } }, // Update to set age to 20
    { new: true }, // Return the updated document
    (err, data) => {
      if (err) return console.error("Update error:", err); // Log error if update fails
      console.log("Updated person by name:", data); // Log the updated document
    }
  );
};

// Delete One by ID
// Function to delete a person by _id using findByIdAndRemove()
const removeById = (personId) => {
  Person.findByIdAndRemove(personId, (err, data) => {
    if (err) return console.error("Remove error:", err); // Log error if removal fails
    console.log("Removed person:", data); // Log the removed document
  });
};

// Delete Many by Name
// Function to delete all people with a specific name using Model.remove()
const removeManyByName = (personName) => {
  Person.remove({ name: personName }, (err, data) => {
    if (err) return console.error("Remove many error:", err); // Log error if removal fails
    console.log("Remove many result:", data); // Log the result (e.g., number of documents affected)
  });
};

// Chain Search Query Helpers
// Function to find people who like burritos, sort by name, limit to 2, and exclude age
const findAndSort = () => {
  Person.find({ favoriteFoods: "burritos" }) // Find people who like burritos
    .sort("name") // Sort by name alphabetically
    .limit(2) // Limit to 2 results
    .select("-age") // Exclude the age field (prefix with - to exclude)
    .exec((err, data) => {
      // Execute the query and handle the result
      if (err) return console.error("Chain query error:", err); // Log error if query fails
      console.log("Chained query result:", data); // Log the final result
    });
};

// Execute functions (example usage)
// These calls demonstrate the functions with sample data
// Replace 'someValidObjectId' with actual _ids from your database after the first save
createAndSavePerson();

const peopleArray = [
  { name: "Jane Smith", age: 30, favoriteFoods: ["pasta", "burritos"] },
  { name: "Mary Johnson", age: 22, favoriteFoods: ["burritos", "tacos"] },
];
createManyPeople(peopleArray);

findPeopleByName("John Doe");
findOneByFood("sushi");
findPersonById("someValidObjectId"); // Update with real _id
updateFavoriteFood("someValidObjectId"); // Update with real _id
updateAgeByName("John Doe");
removeById("someValidObjectId"); // Update with real _id
removeManyByName("Mary");
findAndSort();
