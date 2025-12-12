import { BASE_URL } from "@/common/api";

interface IOptions {
  method?: string;
  headers?: Record<string, string>;
  data?: Record<string, unknown>;
}

export async function request(url: string, options: IOptions) {
  const { method = "POST", headers = {}, data = {} } = options;

  const response = await fetch(`${BASE_URL}${url}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    body: method === "GET" ? undefined : JSON.stringify(data),
    credentials: "include",
  });

  return response.json();
}
