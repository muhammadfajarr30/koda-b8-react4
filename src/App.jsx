import React from "react";
import { filterUsers } from "./lib/filter.js";
import { useState, useEffect } from "react";

/**
 * @returns {Array<Object>}
 */

function useDataUsers() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setUsers(data);
      });
  }, []);
  return users;
}

const App = () => {
  const users = useDataUsers();
  const [searchName, setSearchName] = useState("");
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [error, setError] = useState("");
  const displayUsers = filteredUsers.length > 0 ? filteredUsers : users;

/**
 * @param {React.FormEvent<HTMLFormElement>} e
 * @returns {void}
 */

  function searchForm(e) {
    e.preventDefault();
    const result = filterUsers(users, searchName);
    if (result.length === 0) {
      setError("nama tidak ditemukan");
    } else {
      setError("");
    }
    setFilteredUsers(result);
  }
  return (
    <div className="flex flex-col">
      <h1 className="text-center text-4xl font-bold text-green-600">
        Contact List
      </h1>

      <form
        onSubmit={searchForm}
        className="flex justify-center p-4 px-56 gap-1.5">
        <input
          value={searchName}
          onChange={(e) => setSearchName(e.target.value)}
          className="w-full p-2 outline-none rounded-2xl border-2 border-green-400 "
          type="text"
          placeholder="Search name..."
        />
        <button className="bg-green-400 p-4 rounded-2xl text-white">
          Search
        </button>
      </form>
        {error && <p className="text-center text-red-500">{error}</p>}
      <div className="grid grid-cols-4 gap-2 px-56">
        {displayUsers.map((users) => (
          <div
            key={users.id}
            className="border p-4 rounded-xl border-green-500 shadow-xl">
            <p className="text-lg font-bold text-center text-green-500">
              {users.name}
            </p>
            <p className="text-center">{users.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
