import fs from 'fs';

const DB_PATH = './data/users.json'; // use whatever path your starter file already had

export function readUsers() {
  const data = fs.readFileSync(DB_PATH, 'utf8').trim();
  if (!data) {
    return [];
  }
  return JSON.parse(data);
}