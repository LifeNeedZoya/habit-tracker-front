export const setSession = (token: string | null) => {
  if (token) {
    localStorage.setItem("AUTH_ACCESS_KEY", token);
  }
};
