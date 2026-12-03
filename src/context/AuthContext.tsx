import { createContext, useCallback, useEffect, useState, type ReactNode } from "react";
import { supabase } from "../components/lib/supabaseClient";
import type { User } from "@supabase/supabase-js";
import { useNavigate } from "react-router-dom";



interface AuthUser {
  id: string;
  name:string;
  email?: string;
  gender: string;
role:string;


}

interface AuthContextValue {
  user: AuthUser | null;
  isAdmin:boolean;
  loading: boolean;
  logout: () =>Promise<void>;
  refreshProfile: () =>Promise<void>

}


// interface UserType {
//   id: string;
//   // name:string;
//   email?: string;
//   // gender: string;
// role:string;
// user_metadata;
// }


export const AuthContext = createContext<AuthContextValue>({
  user: null,
  isAdmin:false,
  loading: true,
  logout:async () =>{},
  refreshProfile:async() =>{}
});


export async function buildUser(user:User):Promise<AuthUser>{
  const {data, error} = await supabase.from("profiles").select('name, gender,avatar_url, role').eq('id', user.id).maybeSingle()
console.log(data)
if(error) console.error(error.message)

  return{
    id:user.id,
    email:user.email,
    name:data?.name ?? user.user_metadata?.name ?? "",
    gender:data?.gender ?? null,
    // avatar_url:data?.avatar_url ?? null,
    role: data.role === "admin" ? 'admin' : 'user'
  }
}





export default function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
const navigate = useNavigate()

  useEffect(() => {
   
let active = true

  const {data: {subscription}} = supabase.auth.onAuthStateChange((event, session) =>{
    if(event === "TOKEN_REFRESHED")return;
console.log(session.user)
    setTimeout(async () =>{
      if(!active) return
      const next = session?.user ? await buildUser(session.user) :null
      if(!active) return
      setUser(next)
      setLoading(false)

    }, 0)
  }) 

return() =>{
  active = false
  subscription.unsubscribe()
}

  }, []);



 const logout = useCallback(async() =>{
  
  const {error} = await supabase.auth.signOut()
  console.log(error)
  navigate('/', {replace:true})
 }, [navigate])




 const refreshProfile = useCallback(async ()=>{
  const {data} = await supabase.auth.getUser()
  if(data.user) setUser(await buildUser(data.user))
 }, [])



  return (
    <AuthContext.Provider value={{ user,isAdmin: user?.role === 'admin', loading, logout, refreshProfile }}>
      {children}
    </AuthContext.Provider>
  );
}


