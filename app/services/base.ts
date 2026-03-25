export const api = async (
  url: string,
  method: string,
  data?: any,
  token?: string
) => {
  const res = await fetch(`/api${url}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },

    // 🔥 THIS LINE FIXES EVERYTHING
    credentials: "include",
    mode: "same-origin",
    body: data ? JSON.stringify(data) : null,
  });

  return res.json();
};