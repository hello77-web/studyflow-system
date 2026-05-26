class InMemoryTaskRepository {
  constructor() {
    this.tasks = [];
  }

  save(task) {
    const index = this.tasks.findIndex(t => t.id === task.id);
    if (index >= 0) {
      this.tasks[index] = task;
    } else {
      this.tasks.push(task);
    }
    return task;
  }

  findById(id) {
    return this.tasks.find(t => t.id === id);
  }

  findByLearnerId(learnerId) {
    return this.tasks.filter(t => t.learnerId === learnerId);
  }

  findBySubjectId(subjectId) {
    return this.tasks.filter(t => t.subjectId === subjectId);
  }

  delete(id) {
    const index = this.tasks.findIndex(t => t.id === id);
    if (index >= 0) {
      return this.tasks.splice(index, 1)[0];
    }
    return null;
  }
}

module.exports = InMemoryTaskRepository;