import { createContext } from "react";
import { useState } from "react";

interface User {
  id: string;
  email: string;
  password: string;
}

export const authContext = createContext({ user: null, loading: true });

async function AuthProvider() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
}
