const STORAGE_KEY = "users";

export const usersService = {
  getAll: () => {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  },

  saveAll: (users) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  },

  create: (user) => {
    const users = usersService.getAll();

    const newUser = {
      ...user,
      id: String(Date.now()),
    };

    usersService.saveAll([...users, newUser]);
    return newUser;
  },

  delete: (id) => {
    const users = usersService.getAll();

    const updated = users.filter((u) => String(u.id) !== String(id));

    usersService.saveAll(updated);
    return updated;
  },

  update: (id, data) => {
    const users = usersService.getAll();

    const updated = users.map((u) => {
      if (String(u.id) === String(id)) {
        return { ...u, ...data };
      }
      return u;
    });

    usersService.saveAll(updated);
    return updated;
  },
};