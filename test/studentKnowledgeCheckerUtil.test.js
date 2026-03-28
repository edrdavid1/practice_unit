import { expect } from 'chai';
import * as studentKnowledgeCheckerUtil from '../utils/studentKnowledgeCheckerUtil.js';

describe('Student Knowledge Checker Utility', () => {
  const correctAnswers = { q1: 'A', q2: 'B', q3: 'C' };

  it('should return true if all answers are correct', () => {
    const studentAnswers = { q1: 'A', q2: 'B', q3: 'C' };
    expect(studentKnowledgeCheckerUtil.checkStudentKnowledge(studentAnswers, correctAnswers)).to.be.true;
  });

  it('should return false if some answers are incorrect', () => {
    const studentAnswers = { q1: 'A', q2: 'C', q3: 'C' };
    expect(studentKnowledgeCheckerUtil.checkStudentKnowledge(studentAnswers, correctAnswers)).to.be.false;
  });

  it('should return false if the number of answers is different', () => {
    const studentAnswers = { q1: 'A', q2: 'B' };
    expect(studentKnowledgeCheckerUtil.checkStudentKnowledge(studentAnswers, correctAnswers)).to.be.false;
  });

  it('should return false if the keys are different', () => {
    const studentAnswers = { q1: 'A', q2: 'B', q4: 'C' };
    expect(studentKnowledgeCheckerUtil.checkStudentKnowledge(studentAnswers, correctAnswers)).to.be.false;
  });
});
