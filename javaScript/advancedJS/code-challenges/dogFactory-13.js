// Write your code here:

function dogFactory(name, breed, weight) {
  if(typeof name === 'string' && typeof breed === 'string' && typeof weight === 'number') {
    return {
      _name: name,
      _breed: breed,
      _weight: weight,
      set name(name) {
        this._name = name;
      },
      get name() {
        return this._name;
      },
      set breed(breed) {
        this._breed = breed;
      },
      get breed() {
        return this._breed;
      },
      set weight(weight) {
        this._weight = weight;
      },
      get weight() {
        return this._weight;
      },
      bark () {
        return 'ruff! ruff!';
      },
      eatTooManyTreats () {
        this._weight++;
      }
    };
  } else {
    return 'invalid inputs';
  }
}


// The task of this assingment was only to create an object of dog