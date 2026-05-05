import { useState, useEffect } from "react";
import { usersService } from "./usersService";

export const useUsers = () => {
  const [users, setUsers] = useState([]);

  const load = () => {
    const data = usersService.getAll();
    setUsers(data);
  };

  useEffect(() => {
    load();
  }, []);

  const addUser = (user) => {
    usersService.create(user);
    load();
  };

  const deleteUser = (id) => {
    usersService.delete(id);
    load();
  };

  const updateUser = (id, data) => {
    usersService.update(id, data);
    load();
  };

  return {
    users,
    addUser,
    deleteUser,
    updateUser,
  };
};