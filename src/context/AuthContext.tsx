import { createContext, useEffect, useState, type ReactNode } from "react";
import { supabase } from "../components/lib/supabaseClient";

interface AuthUser {
  id: string;
  name:string;
  email?: string;
  gender: string;


}

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
}

export const AuthContext = createContext<AuthContextValue>({
  user: null,
  loading: true,
});

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadSession() {
      const { data, error } = await supabase.auth.getSession();

      console.log(data)
      if (error) {
        console.error(error);
        setUser(null);
      } else {
        const sessionUser = data.session?.user;
        setUser(sessionUser ? {
          id: sessionUser.id,
          email: sessionUser.email,
          name: sessionUser.user_metadata?.name ?? "",
          gender: sessionUser.user_metadata?.gender ?? "",
        } : null);
      }

      setLoading(false);
    }

     loadSession();

    // const {
    //   data: { subscription },
    // } = supabase.auth.onAuthStateChange((_event, session) => {
    //   const sessionUser = session?.user;
    //   setUser(sessionUser ? { id: sessionUser.id, email: sessionUser.email } : null);
    //   setLoading(false);
    // });

    // return () => subscription.unsubscribe();
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading }}>
      {children}
    </AuthContext.Provider>
  );
}


