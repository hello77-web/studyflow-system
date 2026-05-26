class InMemorySubjectRepository {
  constructor() {
    this.subjects = [];
  }

  save(subject) {
    const index = this.subjects.findIndex(s => s.id === subject.id);
    if (index >= 0) {
      this.subjects[index] = subject;
    } else {
      this.subjects.push(subject);
    }
    return subject;
  }

  findById(id) {
    return this.subjects.find(s => s.id === id);
  }

  findByLearnerId(learnerId) {
    return this.subjects.filter(s => s.learnerId === learnerId);
  }

  findByNameAndLearnerId(name, learnerId) {
    return this.subjects.find(s => s.name === name && s.learnerId === learnerId);
  }

  delete(id) {
    const index = this.subjects.findIndex(s => s.id === id);
    if (index >= 0) {
      return this.subjects.splice(index, 1)[0];
    }
    return null;
  }
}

module.exports = InMemorySubjectRepository;