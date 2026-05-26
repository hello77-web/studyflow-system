const Task = require('../domain/Task');

class TaskService {
  constructor(taskRepository, subjectRepository) {
    this.taskRepository = taskRepository;
    this.subjectRepository = subjectRepository;
  }

  createTask(title, description, priority, deadline, subjectId, learnerId) {
    if (!subjectId) {
      throw new Error('BR-02: 任务必须归属科目');
    }

    const subject = this.subjectRepository.findById(subjectId);
    if (!subject) {
      throw new Error('科目不存在');
    }

    const task = new Task(
      `task-${Date.now()}`,
      title,
      description,
      priority,
      new Date(deadline),
      subjectId,
      learnerId
    );

    return this.taskRepository.save(task);
  }

  updateTask(taskId, title, description, priority, deadline) {
    const task = this.taskRepository.findById(taskId);
    if (!task) {
      throw new Error('任务不存在');
    }
    task.update(title, description, priority, new Date(deadline));
    return this.taskRepository.save(task);
  }

  deleteTask(taskId) {
    const task = this.taskRepository.findById(taskId);
    if (!task) {
      throw new Error('任务不存在');
    }
    return this.taskRepository.delete(taskId);
  }

  markTaskAsCompleted(taskId) {
    const task = this.taskRepository.findById(taskId);
    if (!task) {
      throw new Error('任务不存在');
    }
    task.markAsCompleted();
    return this.taskRepository.save(task);
  }

  getTasksByLearner(learnerId) {
    return this.taskRepository.findByLearnerId(learnerId);
  }

  getTasksBySubject(subjectId) {
    return this.taskRepository.findBySubjectId(subjectId);
  }
}

module.exports = TaskService;