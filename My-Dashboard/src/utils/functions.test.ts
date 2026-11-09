import { describe, it, expect } from "vitest";
import type { Todo } from "../types";
import { doublePoints, filterBigTasks, totalXp, mergeDays, toggleTodo, deleteTodo, renameTodo, totalXpOfFinishedTodos} from "./functions";

describe("XP array drills", () => {
    it("doubles each point", () => {
        expect(doublePoints([10, 25, 5])).toEqual([20, 50, 10]);
    });

    it("keeps tasks worth 50 XP or more", () => {
        expect(filterBigTasks([10, 120, 45, 80, 50])).toEqual([120, 80, 50]);
    });

    it("sums all XP", () => {
        expect(totalXp([10, 120, 45])).toBe(175);
    });

    it("merges two days", () => {
        expect(mergeDays([10, 20], [30, 40])).toEqual([10, 20, 30, 40]);
    });

    it("toggles only the matching todo", () => {
        const todos: Todo[] = [
            { id: "a", description: "kitchen", done: false, difficulty: "easy" },
            { id: "b", description: "taxes", done: false, difficulty: "hard" },
        ];
        const result = toggleTodo(todos, "a");
        expect(result[0].done).toBe(true);      
        expect(result[1].done).toBe(false);     
        expect(todos[0].done).toBe(false);     
    });

    it("deletes only the matching todo", () => {
        const todos: Todo[] = [
            { id: "a", description: "kitchen", done: false, difficulty: "easy" },
            { id: "b", description: "taxes", done: false, difficulty: "hard" },
        ];
        expect(deleteTodo(todos, "a")).toHaveLength(1);
        expect(deleteTodo(todos, "a")[0].id).toBe("b");
    });

    it("renames the matching todo", () => {
        const todos: Todo[] = [
            { id: "a", description: "kitchen", done: false, difficulty: "easy" },
            { id: "b", description: "taxes", done: false, difficulty: "hard" },
        ];

        const result = renameTodo(todos, "a", "Cleaning the house");

        expect(result).toEqual([
            { id: "a", description: "Cleaning the house", done: false, difficulty: "easy" },
            { id: "b", description: "taxes", done: false, difficulty: "hard" },
        ]);
        expect(todos[0].description).toBe("kitchen");
    });

   it("sums XP of done todos only", () => {
        const todos: Todo[] = [
            { id: "a", description: "kitchen", done: true,  difficulty: "easy" },   // 10
            { id: "b", description: "taxes",   done: false, difficulty: "hard" },   // 0 (not done!)
            { id: "c", description: "laundry", done: true,  difficulty: "medium" }, // 25
        ];
        expect(totalXpOfFinishedTodos(todos)).toBe(35);
    });
});
