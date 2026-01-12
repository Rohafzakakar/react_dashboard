import { useNavigate } from "react-router-dom";

const NotFound = () => {
   const navigate= useNavigate()
    const goBack =() =>{
        navigate('/')   
    }
    return (
        <>
        <h1>404 - Not found </h1>
        <p>the pege you are lookingv for does noot exist</p>
        <button onClick={goBack}> GO BACK  </button>
        </> 
    
     );
}
 
export default NotFound;