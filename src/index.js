const TaskService = require('./application/TaskService');
const InMemoryTaskRepository = require('./infrastructure/InMemoryTaskRepository');
const InMemorySubjectRepository = require('./infrastructure/InMemorySubjectRepository');
const CLIInterface = require('./interfaces/CLIInterface');

const taskRepository = new InMemoryTaskRepository();
const subjectRepository = new InMemorySubjectRepository();
const taskService = new TaskService(taskRepository, subjectRepository);
const cli = new CLIInterface(taskService);

cli.start();