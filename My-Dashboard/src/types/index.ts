export type Difficulty = "trivial" | "easy" | "medium" | "hard" | "master"

export type Todo = {
    id: string,
    description: string,
    difficulty: Difficulty,
    done: boolean
}

export const XP_TABLE: Record<Difficulty, number> = {
    "trivial": 5,
    "easy": 10,
    "medium": 25,
    "hard": 50,
    "master": 75,
}
