import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import { eq } from 'drizzle-orm';
import { todosTable } from './schema';
  
export const db = drizzle(process.env.DATABASE_URL!);

async function main() {
  // const todo: typeof todosTable.$inferInsert = {
  //   todo: '',
  // };

  // await db.insert(todosTable).values(todo);
  // console.log('New todo created!')

  // const todos = await db.select().from(todosTable);
  // console.log('Getting all users from the database: ', todos)

  // await db.delete(todosTable).where(eq(todosTable.todo, todo.todo));
  // console.log('User deleted!')
}

main();
