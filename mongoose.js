require('dotenv').config();
const mongoose = require('mongoose');

// Connect to MongoDB Atlas using the URI stored in .env
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// ----- Create a Person Schema and Model -----
const { Schema } = mongoose;

const personSchema = new Schema({
  name: { type: String, required: true },
  age: Number,
  favoriteFoods: [String]
});

const Person = mongoose.model('Person', personSchema);

// ----- Create and Save a Record of a Model -----
const createAndSavePerson = (done) => {
  const person = new Person({
    name: 'John Doe',
    age: 30,
    favoriteFoods: ['pizza', 'sushi']
  });

  person.save(function(err, data) {
    if (err) return done(err);
    done(null, data);
  });
};

// ----- Create Many Records with model.create() -----
const createManyPeople = (arrayOfPeople, done) => {
  Person.create(arrayOfPeople, function(err, people) {
    if (err) return done(err);
    done(null, people);
  });
};

// ----- Use model.find() to Search Your Database -----
const findPeopleByName = (personName, done) => {
  Person.find({ name: personName }, function(err, people) {
    if (err) return done(err);
    done(null, people);
  });
};

// ----- Use model.findOne() -----
const findOneByFood = (food, done) => {
  Person.findOne({ favoriteFoods: food }, function(err, person) {
    if (err) return done(err);
    done(null, person);
  });
};

// ----- Use model.findById() -----
const findPersonById = (personId, done) => {
  Person.findById(personId, function(err, person) {
    if (err) return done(err);
    done(null, person);
  });
};

// ----- Classic Update: Find, Edit, then Save -----
const findEditThenSave = (personId, done) => {
  const foodToAdd = 'hamburger';

  Person.findById(personId, function(err, person) {
    if (err) return done(err);

    // Add "hamburger" to the favoriteFoods array
    person.favoriteFoods.push(foodToAdd);

    // Not strictly required here since favoriteFoods is typed as [String],
    // but included as a safeguard in case the type were Mixed:
    // person.markModified('favoriteFoods');

    person.save(function(err, updatedPerson) {
      if (err) return done(err);
      done(null, updatedPerson);
    });
  });
};

// ----- New Update: model.findOneAndUpdate() -----
const findAndUpdate = (personName, done) => {
  const ageToSet = 20;

  Person.findOneAndUpdate(
    { name: personName },
    { age: ageToSet },
    { new: true }, // return the updated document
    function(err, updatedPerson) {
      if (err) return done(err);
      done(null, updatedPerson);
    }
  );
};

// ----- Delete One Document: model.findByIdAndRemove() -----
const removeById = (personId, done) => {
  Person.findByIdAndRemove(personId, function(err, removedPerson) {
    if (err) return done(err);
    done(null, removedPerson);
  });
};

// ----- Delete Many Documents: model.remove() -----
const removeManyPeople = (done) => {
  const nameToRemove = 'Mary';

  Person.remove({ name: nameToRemove }, function(err, result) {
    if (err) return done(err);
    done(null, result);
  });
};

// ----- Chain Search Query Helpers -----
const queryChain = (done) => {
  const foodToSearch = 'burritos';

  Person.find({ favoriteFoods: foodToSearch })
    .sort({ name: 1})     // sort alphabetically by name
    .limit(2)              // limit to two results
    .select('-age')        // hide the age field
    .exec(function(err, data) {
      if (err) return done(err);
      done(null, data);
    });
};

/** **Well Done !!**
* You completed these challenges, let's go celebrate !
*/

//----- **DO NOT EDIT BELOW THIS LINE** ----------------------------------

exports.PersonModel = Person;
exports.createAndSavePerson = createAndSavePerson;
exports.findPeopleByName = findPeopleByName;
exports.findOneByFood = findOneByFood;
exports.findPersonById = findPersonById;
exports.findEditThenSave = findEditThenSave;
exports.findAndUpdate = findAndUpdate;
exports.createManyPeople = createManyPeople;
exports.removeById = removeById;
exports.removeManyPeople = removeManyPeople;
exports.queryChain = queryChain;