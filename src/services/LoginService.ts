import { supabase } from "../components/lib/supabaseClient";



export async function LoginService(password:string, email:string){
    const {data, error} = await supabase.auth.signInWithPassword({password, email})

if(error) throw error

console.log(data, error)
}