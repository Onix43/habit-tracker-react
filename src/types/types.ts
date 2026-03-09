export type Habit = {
  id: string;
  title: string;
  description: string;
  frequency: "daily" | "weekly";
  completed: boolean;
};
