import { useParams } from "react-router-dom";

const About =() =>{
    const {section , id } = useParams()
    return (
        <>
        
             <h1> about </h1>
             <div>Id : {id} </div>
             <div>section : {section} </div>
            
        </>
        
    )
}
export default About;