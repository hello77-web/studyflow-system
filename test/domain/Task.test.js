const Task = require('../../src/domain/Task');

describe('Task', () => {
  let task;

  beforeEach(() => {
    task = new Task(
      'task-1',
      '学习 Node.js',
      '完成 Node.js 基础学习',
      'high',
      new Date('2024-02-01'),
      'subject-1',
      'user-1'
    );
  });

  test('should create a task with pending status', () => {
    expect(task.status).toBe('pending');
    expect(task.createdAt).toBeInstanceOf(Date);
    expect(task.completedAt).toBeNull();
  });

  test('should update task details', () => {
    task.update('学习 JavaScript', '完成 JS 高级学习', 'medium', new Date('2024-02-15'));
    expect(task.title).toBe('学习 JavaScript');
    expect(task.priority).toBe('medium');
  });

  test('should not allow update when task is completed', () => {
    task.markAsCompleted();
    expect(() => {
      task.update('Updated title', '', 'high', new Date());
    }).toThrow('BR-01: 已完成的任务不能修改');
  });

  test('should mark task as completed', () => {
    task.markAsCompleted();
    expect(task.status).toBe('completed');
    expect(task.completedAt).toBeInstanceOf(Date);
  });

  test('should not allow marking completed task as completed again', () => {
    task.markAsCompleted();
    expect(() => {
      task.markAsCompleted();
    }).toThrow('BR-05: 任务已完成，无法重复操作');
  });
});