const findTheOldest = function (people) {
  let oldestPersonIndex = 0;
  let oldestPersonAge = 0;
  // loop through the array of books
  people.forEach((person, index) => {
    const personAge =
      (person.yearOfDeath || new Date().getFullYear()) - person.yearOfBirth;

    if (personAge > oldestPersonAge) {
      oldestPersonAge = personAge;
      oldestPersonIndex = index;
    }
  });

  return people[oldestPersonIndex];
};

// Do not edit below this line
module.exports = findTheOldest;

/**
 * from a array of people, return the oldest person object
 * age = death year - birth year
 * if no death date is given, use todays date instead
 */
