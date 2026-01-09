import { z } from "zod";
import { router, publicProcedure } from "../trpc";
import { db } from "../db";
import { todosTable } from "../db/schema";
import { eq, asc } from "drizzle-orm";

export const todoRouter = router({
  list: publicProcedure.query(() => {
    return db.select().from(todosTable).orderBy(asc(todosTable.id));
  }),

  getCategories: publicProcedure.query(async () => {
    const todos = await db.select().from(todosTable);
    const categories = new Set<string>();
    todos.forEach(todo => {
      if (todo.category) {
        categories.add(todo.category);
      }
    });
    return Array.from(categories).sort();
  }),

  create: publicProcedure
    .input(z.object({ 
      todo: z.string().min(1),
      category: z.string().optional()
    }))
    .mutation(async ({ input }) => {
      try {
        return await db.insert(todosTable).values({ 
          todo: input.todo,
          category: input.category || null
        });
      } catch (error) {
        console.error("Error creating todo:", error);
        throw new Error(`Failed to create todo: ${error instanceof Error ? error.message : String(error)}`);
      }
    }),

  update: publicProcedure
    .input(z.object({
      id: z.number(),
      todo: z.string().min(1),
      category: z.string().optional()
    }))
    .mutation(async ({ input }) => {
      try {
        return await db.update(todosTable)
          .set({
            todo: input.todo,
            category: input.category || null
          })
          .where(eq(todosTable.id, input.id));
      } catch (error) {
        console.error("Error updating todo:", error);
        throw new Error(`Failed to update todo: ${error instanceof Error ? error.message : String(error)}`);
      }
    }),

  delete: publicProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      try {
        return await db.delete(todosTable)
          .where(eq(todosTable.id, input.id));
      } catch (error) {
        console.error("Error deleting todo:", error);
        throw new Error(`Failed to delete todo: ${error instanceof Error ? error.message : String(error)}`);
      }
    }),
});
