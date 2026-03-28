import { expect } from 'chai';
import * as stringUtils from '../utils/stringUtils.js';

describe('String Utilities', () => {
  describe('capitalize', () => {
    it('should capitalize the first letter of a string', () => {
      expect(stringUtils.capitalize('hello')).to.equal('Hello');
    });

    it('should throw an error if input is not a string', () => {
      expect(() => stringUtils.capitalize(123)).to.throw('Input must be a string');
    });
  });

  describe('reverseString', () => {
    it('should reverse a string', () => {
      expect(stringUtils.reverseString('hello')).to.equal('olleh');
    });

    it('should throw an error if input is not a string', () => {
      expect(() => stringUtils.reverseString(123)).to.throw('Input must be a string');
    });
  });

  describe('isPalindrome', () => {
    it('should return true for a palindrome', () => {
      expect(stringUtils.isPalindrome('racecar')).to.be.true;
    });

    it('should return false for a non-palindrome', () => {
      expect(stringUtils.isPalindrome('hello')).to.be.false;
    });

    it('should throw an error if input is not a string', () => {
      expect(() => stringUtils.isPalindrome(123)).to.throw('Input must be a string');
    });
  });
});
