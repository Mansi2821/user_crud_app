// In-memory storage (for demonstration)
// In real application, replace with database like MongoDB, PostgreSQL, etc.
let users = [];
let idCounter = 1;

class User {
  static getAll() {
    return users;
  }

  static getById(id) {
    return users.find(user => user.id === parseInt(id));
  }

  static create(userData) {
    const newUser = {
      id: idCounter++,
      name: userData.name,
      email: userData.email,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    users.push(newUser);
    return newUser;
  }

  static update(id, updateData) {
    const userIndex = users.findIndex(user => user.id === parseInt(id));
    
    if (userIndex === -1) return null;
    
    users[userIndex] = {
      ...users[userIndex],
      ...updateData,
      updatedAt: new Date().toISOString(),
      id: parseInt(id) // Prevent ID change
    };
    
    return users[userIndex];
  }

  static delete(id) {
    const userIndex = users.findIndex(user => user.id === parseInt(id));
    
    if (userIndex === -1) return false;
    
    users.splice(userIndex, 1);
    return true;
  }

  static findByEmail(email) {
    return users.find(user => user.email === email);
  }

  static getCount() {
    return users.length;
  }
}

module.exports = User;