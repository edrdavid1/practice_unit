import { expect } from 'chai';
import * as arrayUtils from '../utils/arrayUtils.js';

describe('Array Utilities', () => {
  describe('findMax', () => {
    it('should return the maximum element in an array', () => {
      expect(arrayUtils.findMax([1, 5, 3])).to.equal(5);
    });

    it('should throw an error if input is not an array', () => {
      expect(() => arrayUtils.findMax('not an array')).to.throw('Input must be an array');
    });
  });

  describe('findMin', () => {
    it('should return the minimum element in an array', () => {
      expect(arrayUtils.findMin([1, 5, 3])).to.equal(1);
    });

    it('should throw an error if input is not an array', () => {
      expect(() => arrayUtils.findMin('not an array')).to.throw('Input must be an array');
    });
  });

  describe('removeDuplicates', () => {
    it('should remove duplicate elements from an array', () => {
      expect(arrayUtils.removeDuplicates([1, 2, 2, 3])).to.deep.equal([1, 2, 3]);
    });

    it('should throw an error if input is not an array', () => {
      expect(() => arrayUtils.removeDuplicates('not an array')).to.throw('Input must be an array');
    });
  });
});
