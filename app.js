// ------------------------------------------------------------------
// CONFIGURATION & DEPENDENCIES
// ------------------------------------------------------------------
// 'dotenv' is used to load environment variables from a .env file.
// We use this to keep sensitive information (like database passwords) out of the code.
require('dotenv').config();

// 'mongoose' is the ODM (Object Data Modeling) library for MongoDB and Node.js.
// It allows us to interact with MongoDB using JavaScript objects.
const mongoose = require('mongoose');

// ------------------------------------------------------------------
// 1. DATABASE CONNECTION
// ------------------------------------------------------------------
// Retrieve the connection URI from the environment variables.
const mongoURI = process.env.MONGO_URI;

// Connect to the MongoDB database.
// useNewUrlParser & useUnifiedTopology are options to avoid deprecation warnings.
mongoose.connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('Database connection successful'))
    .catch(err => console.error('Database connection error:', err));


// ------------------------------------------------------------------
// 2. SCHEMA DEFINITION
// ------------------------------------------------------------------
// A schema defines the structure of the documents within a collection.
// Here we define what a 'Person' looks like in our database.
const personSchema = new mongoose.Schema({
    name: {
        type: String,     // Data type is String
        required: true    // This field is mandatory
    },
    age: Number,          // Data type is Number (optional by default)
    favoriteFoods: [String] // An array of Strings
});

// Create the Model from the Schema.
// The model is the class we use to construct documents and query the database.
// 'Person' is the singular name of the collection (Mongoose will look for 'people').
const Person = mongoose.model('Person', personSchema);


// ------------------------------------------------------------------
// 3. CRUD OPERATIONS (Create, Read, Update, Delete)
// ------------------------------------------------------------------

/**
 * createAndSavePerson
 * Creates a new document instance and saves it to the database.
 * 
 * @param {Function} done - A standard Node.js callback: function(err, data)
 * - If success: done(null, savedData)
 * - If error: done(error)
 */
const createAndSavePerson = async (done) => {
    try {
        // Instantiate a new Person document
        const person = new Person({
            name: "John Doe",
            age: 30,
            favoriteFoods: ["Pizza", "Burger"]
        });

        // Save the document to the database asynchronously
        const data = await person.save();
        
        // Call the callback with the result
        done(null, data);
    } catch (err) {
        // Call the callback with the error
        done(err);
    }
};

/**
 * createManyPeople
 * Creates multiple documents at once using Model.create().
 * 
 * @param {Array} arrayOfPeople - An array of objects to save
 * @param {Function} done - Callback function
 */
const createManyPeople = async (arrayOfPeople, done) => {
    try {
        // Model.create() takes an array of objects and saves them all
        const data = await Person.create(arrayOfPeople);
        done(null, data);
    } catch (err) {
        done(err);
    }
};

/**
 * findPeopleByName
 * Searches the database for all documents matching the criteria.
 * 
 * @param {String} personName - The name to search for
 * @param {Function} done - Callback function
 */
const findPeopleByName = async (personName, done) => {
    try {
        // Model.find() returns an array of matches (can be empty)
        const data = await Person.find({ name: personName });
        done(null, data);
    } catch (err) {
        done(err);
    }
};

/**
 * findOneByFood
 * Finds a SINGLE document matching the criteria.
 * Useful when you know the field refers to a unique item or you only want the first match.
 * 
 * @param {String} food - The food string to search in favoriteFoods array
 * @param {Function} done - Callback function
 */
const findOneByFood = async (food, done) => {
    try {
        // Model.findOne() returns a single document object, not an array.
        // Even though favoriteFoods is an array, Mongoose allows searching by a single value.
        const data = await Person.findOne({ favoriteFoods: food });
        done(null, data);
    } catch (err) {
        done(err);
    }
};

/**
 * findPersonById
 * Finds a document by its unique _id field.
 * Every document in MongoDB has a unique _id automatically generated (unless manually set).
 * 
 * @param {String} personId - The unique ID string
 * @param {Function} done - Callback function
 */
const findPersonById = async (personId, done) => {
    try {
        // Model.findById() is a convenience method for findOne({ _id: personId })
        const data = await Person.findById(personId);
        done(null, data);
    } catch (err) {
        done(err);
    }
};

/**
 * findEditThenSave
 * Classic Update Pattern:
 * 1. Find the document.
 * 2. Modify specific fields.
 * 3. Save the document again.
 * 
 * @param {String} personId - The ID of the person to update
 * @param {Function} done - Callback function
 */
const findEditThenSave = async (personId, done) => {
    try {
        // 1. Find
        const person = await Person.findById(personId);
        
        // Check if person exists
        if (!person) return done(new Error("Person not found"));

        // 2. Edit (Add "hamburger" to the list of favorite foods)
        person.favoriteFoods.push("hamburger");

        // 3. Save
        const updatedPerson = await person.save();
        done(null, updatedPerson);
    } catch (err) {
        done(err);
    }
};

/**
 * findAndUpdate
 * 'Atomic' Update: Performs find and update in a single database operation.
 * 
 * @param {String} personName - Name of the person to update
 * @param {Function} done - Callback function
 */
const findAndUpdate = async (personName, done) => {
    try {
        // findOneAndUpdate parameters:
        // 1. Filter Criteria ({ name: personName })
        // 2. Update Operation ({ age: 20 }) - Sets age to 20
        // 3. Options ({ new: true }) - Returns the MODIFIED document instead of the original
        const updatedPerson = await Person.findOneAndUpdate(
            { name: personName },
            { age: 20 },
            { new: true } 
        );
        done(null, updatedPerson);
    } catch (err) {
        done(err);
    }
};

/**
 * removeById
 * Deletes a document by its ID.
 * 
 * @param {String} personId - The ID to delete
 * @param {Function} done - Callback function
 */
const removeById = async (personId, done) => {
    try {
        // Finds the document by ID and removes it in one step
        const removedPerson = await Person.findByIdAndRemove(personId);
        done(null, removedPerson);
    } catch (err) {
        done(err);
    }
};

/**
 * removeManyPeople
 * Deletes all documents matching a specific criteria.
 * 
 * @param {Function} done - Callback function
 */
const removeManyPeople = async (done) => {
    const nameToRemove = "Mary";
    try {
        // Model.deleteMany() removes all documents where name is "Mary"
        // Note: Model.remove() is deprecated in newer Mongoose versions.
        const result = await Person.deleteMany({ name: nameToRemove });
        done(null, result);
    } catch (err) {
        done(err);
    }
};

/**
 * queryChain
 * Demonstrates Mongoose's ability to chain query helpers.
 * This does not execute the query until .exec() is called.
 * 
 * @param {Function} done - Callback function
 */
const queryChain = (done) => {
    const foodToSearch = "burritos";
    
    // 1. Find people who like "burritos"
    Person.find({ favoriteFoods: foodToSearch })
        // 2. Sort results by name in ascending order (1 = asc, -1 = desc)
        .sort({ name: 1 }) 
        // 3. Limit the results to just 2 documents
        .limit(2)
        // 4. Select fields to hide (0) or show (1). Here we hide the 'age' field
        .select({ age: 0 }) 
        // 5. Execute the query
        .exec()
        .then(data => {
            done(null, data);
        })
        .catch(err => {
            done(err);
        });
};

// ------------------------------------------------------------------
// EXPORTS
// ------------------------------------------------------------------
// Export operations to be used in other files (e.g., test scripts or server.js)
module.exports = {
    Person,
    createAndSavePerson,
    createManyPeople,
    findPeopleByName,
    findOneByFood,
    findPersonById,
    findEditThenSave,
    findAndUpdate,
    removeById,
    removeManyPeople,
    queryChain
};
