import { expect } from 'chai';
import * as mathUtils from '../utils/mathUtils.js';

describe('Math Utilities', () => {
  describe('add', () => {
    it('should correctly add two numbers', () => {
      expect(mathUtils.add(2, 3)).to.equal(5);
    });
  });

  describe('subtract', () => {
    it('should correctly subtract two numbers', () => {
      expect(mathUtils.subtract(5, 3)).to.equal(2);
    });
  });

  describe('multiply', () => {
    it('should correctly multiply two numbers', () => {
      expect(mathUtils.multiply(2, 3)).to.equal(6);
    });
  });

  describe('divide', () => {
    it('should correctly divide two numbers', () => {
      expect(mathUtils.divide(6, 3)).to.equal(2);
    });

    it('should throw an error when dividing by zero', () => {
      expect(() => mathUtils.divide(6, 0)).to.throw('Cannot divide by zero');
    });
  });
});
