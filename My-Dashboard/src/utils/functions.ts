import { type Todo , type Difficulty, XP_TABLE} from "../types";

export const doublePoints = (points: number[]): number[] => {
    return points.map(point => point * 2)
}

export const BIG_TASK_THRESHOLD = 50;
export const filterBigTasks = (points: number[]): number[] => {
    return points.filter(point => point >= BIG_TASK_THRESHOLD)
}

export const totalXp = (points: number[]): number =>  {
  return points.reduce((acc, point) => acc + point, 0)
}

export const mergeDays = (day1: number[], day2: number[]): number[] => {
  return [...day1, ...day2]
}

export const addTodo = (todos: Todo[], text: string): Todo[] => {
  const newTodo: Todo = {id: crypto.randomUUID(), description: text, difficulty: "easy", done: false};
  return [...todos, newTodo]
}

export const toggleTodo = (todos: Todo[], id: string): Todo[] => {
  return todos.map(todo =>
    todo.id === id ? { ...todo, done: !todo.done } : todo
  );
}

export const deleteTodo = (todos: Todo[], id: string): Todo[] => {
  return todos.filter(todo => todo.id !== id)
}

export const renameTodo = (todos: Todo[], id: string, newText: string): Todo[] => {
  return todos.map(todo => 
    todo.id === id ? {...todo, description: newText} : todo
  )
}

export const totalXpOfFinishedTodos = (todos: Todo[]): number => {
  const filteredTodos = todos.filter(todo => todo.done === true)
  return filteredTodos.reduce((acc, todo) => acc + XP_TABLE[todo.difficulty],0);
}