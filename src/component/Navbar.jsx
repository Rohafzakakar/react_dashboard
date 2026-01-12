import { useNavigate } from "react-router-dom";
import NavItem from "./NavItem"

const Navbar =() =>{
    const navItems=[
        {
             label : " Home ",
             path: "/",
             classes:" ",
            
        },
        {
             label : " About ",
             path: "/about",
             classes:" ",
            
        },
        {
            
             label : " Service ",
             path: "/service",
             classes:" "
             
            
        },
        {
             label : " Contact ",
             path: "/contact",
             classes:" ",
            
        },    

    ];
    const navigate = useNavigate()

    return(
        <nav>
            <ul>
                {navItems.map(item => (
                   <NavItem 
                    key={item.label}
                    label={item.label}
                    path={item.path}
                    />
                ))}
            </ul>
            <button onClick={() =>navigate("/sign-in")}>SignIn</button>
            <button onClick={() =>navigate("/sign-up")}>Signup</button>
        </nav>

    )
}

export default Navbar;
