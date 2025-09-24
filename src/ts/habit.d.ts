export interface Habit {
  id: string;
  name: string;
  description: number;
  FrequencyType: string;
  FrequencyValue: int;
  FrequencyInWeek: int;
  createdAt: string;
  updatedAt: string;
}

export type CreateHabit = Omit<Habit, "id" | "createdAt" | "updatedAt">;

export type Updatehabit = Partial<Omit<Habit, "id">>;

// type WithRequired<T, K extends keyof T> = T & { [P in K]-?: T[P] };

// type UserWithName = WithRequired<User, "name">;

// interface HabitWithName extends Habit {
//  name: NonNullable<User["name"]>;
// }
