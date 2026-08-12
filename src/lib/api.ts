// const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

// export async function fetchApi<T>(
//   endpoint: string,
//   options: RequestInit = {}
// ): Promise<{ success: boolean; message: string; data: T }> {
//   const token = typeof window !== "undefined" ? localStorage.getItem("craftify_token") : null;

//   const headers: Record<string, string> = {
//     "Content-Type": "application/json",
//     ...(options.headers as Record<string, string>),
//   };

//   if (token) {
//     headers["Authorization"] = `Bearer ${token}`;
//   }

//   try {
//     const res = await fetch(`${API_BASE_URL}${endpoint}`, {
//       ...options,
//       headers,
//     });

//     const result = await res.json();
//     if (!res.ok && !result.message) {
//       throw new Error(`HTTP Error: ${res.status}`);
//     }
//     return result;
//   } catch (error: any) {
//     console.error(`API Fetch Error (${endpoint}):`, error);
//     return {
//       success: false,
//       message: error.message || "Network request failed",
//       data: null as any,
//     };
//   }
// }

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export async function fetchApi<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<{ success: boolean; message: string; data: T }> {
  const token = typeof window !== "undefined" ? localStorage.getItem("craftify_token") : null;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  try {
    const res = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const result = await res.json();

    if (!res.ok) {
      throw new Error(result.message || `HTTP Error: ${res.status}`);
    }

    return result;
  } catch (error: any) {
    console.error(`API Fetch Error (${endpoint}):`, error);
    return {
      success: false,
      message: error.message || "Network request failed",
      data: null as any,
    };
  }
}