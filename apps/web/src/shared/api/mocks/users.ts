import type { ApiSchemas } from '../types';
import { readStorage, writeStorage } from './storage';

type UserRecord = { user: ApiSchemas['User']; password: string };

const USERS_STORAGE_KEY = 'msw:users';

const seedUsers: UserRecord[] = [
  {
    user: {
      id: '00000000-0000-4000-8000-000000000001',
      email: 'admin@gmail.com',
      name: 'Admin',
    },
    password: '123456',
  },
];

function readUsers() {
  const users = readStorage<UserRecord[]>(USERS_STORAGE_KEY, []);

  if (users.length === 0) {
    writeStorage(USERS_STORAGE_KEY, seedUsers);
    return seedUsers;
  }

  return users;
}

export function findUserById(id: string) {
  return readUsers().find((item) => item.user.id === id)?.user;
}

export function findUserByEmail(email: string) {
  return readUsers().find((item) => item.user.email === email);
}

export function createUser(email: string, password: string, name: string | null) {
  const user: ApiSchemas['User'] = { id: crypto.randomUUID(), email, name };

  writeStorage(USERS_STORAGE_KEY, [...readUsers(), { user, password }]);

  return user;
}
