import { NavLink } from "react-router-dom";
const NavItem = ({label , path , classes}) => {
    return (
        <li>
            <NavLink 
                 to={path}
                 //className={classes} 
                 className={({isActive}) => {
                    if(isActive){
                        return classes + " active "
                    }else{
                        return classes
                    }
                 }}>
                 {label}
            </NavLink>
        </li>
      );
}
 
export default NavItem;