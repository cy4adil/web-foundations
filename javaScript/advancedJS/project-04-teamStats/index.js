const team = {
  // players array having three objects
  _players: [
    {
      firstName: 'Adil',
      lastName: 'Waheed',
      age: 33
    },
    {
      firstName: 'Omer',
      lastName: 'Waheed',
      age: 42
    },
    {
      firstName: 'Jonny Sins',
      lastName: 'Sins of Papa Johns',
      age: 52
    }
  ],
  // games array having three objects of games
  _games: [
    {
      opponent: 'Spartans',
      teamPoints: 45,
      opponentPoints: 87
    },
    {
      opponent: 'Protons',
      teamPoints: 56,
      opponentPoints: 78
    },
    {
      opponent: 'Gladiators',
      teamPoints: 87,
      opponentPoints: 96
    }
  ],
  // adding getter method for players and games
  get players() {
    return this._players;
  },
  get games() {
    return this._games;
  },
  // adding data
  // adding new player to our team
  addPlayer(newFirstName, newLastName, newAge) {
    let player = {
      firstName: newFirstName,
      lastName: newLastName,
      age: newAge
    };
    this._players.push(player);
  },
  // adding game results
  addGame(newOpponent, newTeamPoints, newOpponentPoints) {
    let game = {
      opponent: newOpponent,
      teamPoints: newTeamPoints,
      opponentPoints: newOpponentPoints
    };
    this._games.push(game);
  }
};

let bunny = team.addPlayer('Bugs', 'Bunny', 76);
console.log(team.players);
console.log('\n');

let titans = team.addGame('Titans', 100, 98);
console.log(team.games);
