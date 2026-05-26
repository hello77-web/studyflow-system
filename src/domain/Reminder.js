class Reminder {
  constructor(id, taskId, remindAt) {
    this.id = id;
    this.taskId = taskId;
    this.remindAt = remindAt;
    this.isSent = false;
    this.createdAt = new Date();
    this.sentAt = null;
  }

  markAsSent() {
    if (this.isSent) {
      throw new Error('提醒已发送');
    }
    this.isSent = true;
    this.sentAt = new Date();
  }
}

module.exports = Reminder;