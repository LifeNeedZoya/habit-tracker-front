import { CustomFetch } from "./fetch";

export const getHabits = async () => {
  const data = await CustomFetch({
    method: "GET",
    endpoint: "/api/v1",
    errorMsg: "Error in fetching habits",
  });
  console.log(data);
  return data;
};
