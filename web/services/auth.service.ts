const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const authService = {
  async login(email: string, password: string) {
    console.log("API_URL: ", API_URL);
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    return response.json();
  },

  async logout() {
    await fetch("/api/auth/logout", {
      method: "POST",
    });
  },

  async me() {
    console.log("API_URL: ", API_URL);

    const response = await fetch("/api/auth/me");

    return response.json();
  },
};
