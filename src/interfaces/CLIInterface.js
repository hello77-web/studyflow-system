const readline = require('readline');

class CLIInterface {
  constructor(taskService) {
    this.taskService = taskService;
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
      prompt: 'StudyFlow> '
    });
  }

  start() {
    console.log('欢迎使用 StudyFlow 学习任务管理系统');
    console.log('输入 "help" 查看可用命令');
    this.rl.prompt();

    this.rl.on('line', (input) => {
      this.handleCommand(input.trim());
    }).on('close', () => {
      console.log('感谢使用 StudyFlow，再见！');
      process.exit(0);
    });
  }

  handleCommand(command) {
    const parts = command.split(' ');
    const cmd = parts[0].toLowerCase();

    switch (cmd) {
      case 'help':
        this.showHelp();
        break;
      case 'create':
        this.createTask();
        break;
      case 'list':
        this.listTasks();
        break;
      case 'complete':
        this.completeTask(parts[1]);
        break;
      case 'exit':
        this.rl.close();
        break;
      default:
        console.log('未知命令，请输入 "help" 查看可用命令');
    }

    if (cmd !== 'create') {
      this.rl.prompt();
    }
  }

  showHelp() {
    console.log('\n可用命令：');
    console.log('  create    - 创建新任务');
    console.log('  list      - 列出所有任务');
    console.log('  complete  - 标记任务完成');
    console.log('  exit      - 退出系统');
    console.log('');
  }

  async createTask() {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });

    const title = await this.question(rl, '任务标题: ');
    const description = await this.question(rl, '任务描述: ');
    const priority = await this.question(rl, '优先级 (high/medium/low): ');
    const deadline = await this.question(rl, '截止日期 (YYYY-MM-DD): ');
    const subjectId = await this.question(rl, '科目ID: ');

    rl.close();

    try {
      const task = this.taskService.createTask(title, description, priority, deadline, subjectId, 'user-1');
      console.log(`任务创建成功！任务ID: ${task.id}`);
    } catch (error) {
      console.log(`创建失败: ${error.message}`);
    }

    this.rl.prompt();
  }

  listTasks() {
    const tasks = this.taskService.getTasksByLearner('user-1');
    if (tasks.length === 0) {
      console.log('暂无任务');
      return;
    }

    console.log('\n任务列表:');
    tasks.forEach(task => {
      console.log(`[${task.id}] ${task.title} - ${task.status} - ${task.priority}`);
    });
    console.log('');
  }

  completeTask(taskId) {
    if (!taskId) {
      console.log('请提供任务ID');
      return;
    }

    try {
      const task = this.taskService.markTaskAsCompleted(taskId);
      console.log(`任务 ${task.title} 已标记为完成`);
    } catch (error) {
      console.log(`操作失败: ${error.message}`);
    }
  }

  question(rl, prompt) {
    return new Promise(resolve => {
      rl.question(prompt, answer => {
        resolve(answer);
      });
    });
  }
}

module.exports = CLIInterface;