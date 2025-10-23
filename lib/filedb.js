
const fs = require('fs');
const path = require('path');
const dataPath = path.join(__dirname, '../data/users.json');

function readData() {
  if (!fs.existsSync(dataPath)) return [];
  return JSON.parse(fs.readFileSync(dataPath));
}

function writeData(data) {
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
}

module.exports = {
  getAll: () => readData(),

  create: (user) => {
    const users = readData();
    const newUser = { id: Date.now(), ...user };
    users.push(newUser);
    writeData(users);
    return newUser;
  },

  update: (id, updates) => {
    const users = readData();
    const index = users.findIndex(u => u.id === id);
    if (index === -1) return null;
    users[index] = { ...users[index], ...updates };
    writeData(users);
    return users[index];
  },

  remove: (id) => {
    let users = readData();
    const initialLength = users.length;
    users = users.filter(u => u.id !== id);
    if (users.length === initialLength) return false;
    writeData(users);
    return true;
  }
};
