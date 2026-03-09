export type Habit = {
  id: string;
  title: string;
  description: string;
  frequency: "daily" | "weekly";
  completed: boolean;
};

export type Todo = {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
};
