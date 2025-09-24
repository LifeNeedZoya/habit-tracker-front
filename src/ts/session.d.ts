import { TimeLike } from "fs";

export interface Session {
  id: number;
  status: string;
  duration: number;
  startTime: TimeLike;
  endTime: TimeLike;
  pausedAt: TimeLike;
  pausedTime: number;
  createdAt: string;
  activityId: string;
}

type CreateSession = {
  duration: number;
  startTime: TimeLike;
};

type UpdateSession = Partial<
  Omit<Session, "id", "createdAt", "activityId", "pausedTime", "pausedAt">
>;
