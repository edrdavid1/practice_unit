import { expect } from 'chai';
import * as usersListUtils from '../utils/usersListUtils.js';

describe('Users List Utilities', () => {
  const users = [
    { id: 1, name: 'Alice', age: 25, email: 'alice@example.com' },
    { id: 2, name: 'Bob', age: 30, email: 'bob@example.com' },
    { id: 3, name: 'Charlie', age: 20, email: 'charlie@example.com' },
  ];

  describe('filterUsersByAge', () => {
    it('should filter users by age range', () => {
      const filtered = usersListUtils.filterUsersByAge(users, 20, 25);
      expect(filtered).to.have.lengthOf(2);
      expect(filtered[0].name).to.equal('Alice');
      expect(filtered[1].name).to.equal('Charlie');
    });

    it('should throw an error if users is not an array', () => {
      expect(() => usersListUtils.filterUsersByAge('not an array', 20, 30)).to.throw('Users must be an array');
    });
  });

  describe('sortUsersByName', () => {
    it('should sort users by name alphabetically', () => {
      const sorted = usersListUtils.sortUsersByName(users);
      expect(sorted[0].name).to.equal('Alice');
      expect(sorted[1].name).to.equal('Bob');
      expect(sorted[2].name).to.equal('Charlie');
    });

    it('should throw an error if users is not an array', () => {
      expect(() => usersListUtils.sortUsersByName('not an array')).to.throw('Users must be an array');
    });
  });

  describe('findUserById', () => {
    it('should find a user by ID', () => {
      const user = usersListUtils.findUserById(users, 2);
      expect(user.name).to.equal('Bob');
    });

    it('should return null if user not found', () => {
      const user = usersListUtils.findUserById(users, 999);
      expect(user).to.be.null;
    });

    it('should throw an error if users is not an array', () => {
      expect(() => usersListUtils.findUserById('not an array', 1)).to.throw('Users must be an array');
    });
  });

  describe('isEmailTaken', () => {
    it('should return true if email is taken', () => {
      expect(usersListUtils.isEmailTaken(users, 'alice@example.com')).to.be.true;
    });

    it('should return false if email is not taken', () => {
      expect(usersListUtils.isEmailTaken(users, 'nonexistent@example.com')).to.be.false;
    });

    it('should throw an error if users is not an array', () => {
      expect(() => usersListUtils.isEmailTaken('not an array', 'alice@example.com')).to.throw('Users must be an array');
    });
  });
});
