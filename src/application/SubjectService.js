const Subject = require('../domain/Subject');

class SubjectService {
  constructor(subjectRepository) {
    this.subjectRepository = subjectRepository;
  }

  createSubject(name, color, learnerId) {
    const existing = this.subjectRepository.findByNameAndLearnerId(name, learnerId);
    if (existing) {
      throw new Error('BR-04: 科目名称已存在');
    }

    const subject = new Subject(
      `subject-${Date.now()}`,
      name,
      color,
      learnerId
    );

    return this.subjectRepository.save(subject);
  }

  updateSubject(subjectId, name, color) {
    const subject = this.subjectRepository.findById(subjectId);
    if (!subject) {
      throw new Error('科目不存在');
    }

    if (name && name !== subject.name) {
      const existing = this.subjectRepository.findByNameAndLearnerId(name, subject.learnerId);
      if (existing && existing.id !== subjectId) {
        throw new Error('BR-04: 科目名称已存在');
      }
      subject.updateName(name);
    }

    if (color) {
      subject.updateColor(color);
    }

    return this.subjectRepository.save(subject);
  }

  deleteSubject(subjectId) {
    const subject = this.subjectRepository.findById(subjectId);
    if (!subject) {
      throw new Error('科目不存在');
    }
    return this.subjectRepository.delete(subjectId);
  }

  getSubjectsByLearner(learnerId) {
    return this.subjectRepository.findByLearnerId(learnerId);
  }
}

module.exports = SubjectService;