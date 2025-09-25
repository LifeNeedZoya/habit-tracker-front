import { Habit as Car } from "@/ts";

export const Login = async (): Promise<Car[]> => {
  const response = await fetch("/api/cars?active=true");
  if (!response.ok) {
    throw new Error("Failed to fetch active cars");
  }
  return response.json();
};

export const Signup = async (
  brandId: string,
  active: boolean = true
): Promise<Car[]> => {
  const response = await fetch(`/api/cars?brandId=${brandId}&active=${active}`);
  if (!response.ok) {
    throw new Error("Failed to fetch cars for the specific brand");
  }
  return response.json();
};
