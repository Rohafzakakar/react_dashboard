import { useEffect } from "react"
import { useNavigate } from "react-router-dom"

const ProtectedRoute = ({children}) => {
    const navigate = useNavigate()
    const UserName ='rk'
    const Password = '098'

    let client_username ='rk'
    let client_password ='098'

    useEffect(() =>{
         if(UserName !== client_username || Password !== client_password){
             navigate('/sign-in')
         }else{
            console.log('else')
         }
    }, [] )

    return (
        <>
           {children}
        </>
    );   
}
 
export default ProtectedRoute;