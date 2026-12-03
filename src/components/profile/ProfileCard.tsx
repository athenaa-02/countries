import { useContext } from "react"
import { AuthContext } from "../../context/AuthContext"

function ProfileCard() {
 const {user, loading, logout} = useContext(AuthContext)
 console.log(user)

   if(loading){ <p>loading...</p>}
  return (
    <>
    <div>
       <span>{user?.name}</span>
       <p>{user?.email}</p>
       <span>{user?.gender}</span>
    </div>
    <div>
      <button onClick={() => logout()} className="bg-[red] text-white p-1.5 cursor-pointer">logout</button>
    </div>
    </>
  )
}

export default ProfileCard