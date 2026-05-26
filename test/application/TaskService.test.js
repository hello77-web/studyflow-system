const TaskService = require('../../src/application/TaskService');
const InMemoryTaskRepository = require('../../src/infrastructure/InMemoryTaskRepository');
const InMemorySubjectRepository = require('../../src/infrastructure/InMemorySubjectRepository');
const Subject = require('../../src/domain/Subject');

describe('TaskService', () => {
  let taskService;
  let taskRepository;
  let subjectRepository;

  beforeEach(() => {
    taskRepository = new InMemoryTaskRepository();
    subjectRepository = new InMemorySubjectRepository();
    taskService = new TaskService(taskRepository, subjectRepository);

    const subject = new Subject('subject-1', '数学', '#FF0000', 'user-1');
    subjectRepository.save(subject);
  });

  test('should create a task', () => {
    const task = taskService.createTask(
      '学习代数',
      '完成代数第一章',
      'high',
      '2024-02-01',
      'subject-1',
      'user-1'
    );

    expect(task.id).toBeDefined();
    expect(task.title).toBe('学习代数');
    expect(task.subjectId).toBe('subject-1');
  });

  test('should throw error when subject does not exist', () => {
    expect(() => {
      taskService.createTask(
        '学习代数',
        '',
        'high',
        '2024-02-01',
        'subject-non-existent',
        'user-1'
      );
    }).toThrow('科目不存在');
  });

  test('should throw error when subjectId is empty', () => {
    expect(() => {
      taskService.createTask(
        '学习代数',
        '',
        'high',
        '2024-02-01',
        '',
        'user-1'
      );
    }).toThrow('BR-02: 任务必须归属科目');
  });

  test('should mark task as completed', () => {
    const task = taskService.createTask(
      '学习代数',
      '',
      'high',
      '2024-02-01',
      'subject-1',
      'user-1'
    );

    const completedTask = taskService.markTaskAsCompleted(task.id);
    expect(completedTask.status).toBe('completed');
  });
});