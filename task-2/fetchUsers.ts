type Users = string[];
type UserData = { name: string, loadedAt: string};
const users: Users = ['Alice', 'Bob', 'Charlie'];


async function* fetchUsers(names: Users): AsyncGenerator<UserData> {
  for (const name of names) {
    yield new Promise<UserData>(resolve => {
      setTimeout(() => {
        resolve({ name, loadedAt: new Date().toISOString()});
      }, 100);
    });
  }
}


async function main() {
  for await (const user of fetchUsers(users)) {
    console.log(user);
  }
}

main();
