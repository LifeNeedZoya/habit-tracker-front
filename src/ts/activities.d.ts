import { CreateSession } from "./session";

export interface activity {
  name: string;
  sessionNumber: number;
  startTime: string;
  totalDuration: number;
  sessions: CreateSession;
}
