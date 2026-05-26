class Task {
  constructor(id, title, description, priority, deadline, subjectId, learnerId) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.priority = priority;
    this.deadline = deadline;
    this.status = 'pending';
    this.subjectId = subjectId;
    this.learnerId = learnerId;
    this.createdAt = new Date();
    this.completedAt = null;
  }

  update(title, description, priority, deadline) {
    if (this.status === 'completed') {
      throw new Error('BR-01: 已完成的任务不能修改');
    }
    this.title = title;
    this.description = description;
    this.priority = priority;
    this.deadline = deadline;
  }

  markAsInProgress() {
    if (this.status === 'completed') {
      throw new Error('BR-05: 任务状态只能正向流转');
    }
    this.status = 'inProgress';
  }

  markAsCompleted() {
    if (this.status === 'completed') {
      throw new Error('BR-05: 任务已完成，无法重复操作');
    }
    this.status = 'completed';
    this.completedAt = new Date();
  }

  markAsPending() {
    if (this.status === 'completed') {
      throw new Error('BR-05: 任务状态只能正向流转');
    }
    this.status = 'pending';
  }
}

module.exports = Task;