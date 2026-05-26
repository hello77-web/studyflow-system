class Learner {
  constructor(id, username, email, passwordHash) {
    this.id = id;
    this.username = username;
    this.email = email;
    this.passwordHash = passwordHash;
    this.createdAt = new Date();
    this.lastLoginAt = null;
  }

  updateLastLogin() {
    this.lastLoginAt = new Date();
  }
}

module.exports = Learner;