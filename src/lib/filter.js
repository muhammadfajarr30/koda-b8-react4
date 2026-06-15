
/**
 * @typedef {Object} User
 * @property {number} id
 * @property {string} name
 * @property {string} email
 */

/**
 * @param {User[]} users
 * @param {string} searchName
 * @returns {User[]}
 */

export function filterUsers(users, searchName) {
  return users.filter((user) =>
    user.name.toLowerCase().includes(searchName.toLowerCase())
  );
}