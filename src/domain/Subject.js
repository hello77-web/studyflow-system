class Subject {
  constructor(id, name, color, learnerId) {
    this.id = id;
    this.name = name;
    this.color = color || '#3B82F6';
    this.learnerId = learnerId;
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  updateName(name) {
    this.name = name;
    this.updatedAt = new Date();
  }

  updateColor(color) {
    this.color = color;
    this.updatedAt = new Date();
  }
}

module.exports = Subject;