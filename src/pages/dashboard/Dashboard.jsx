import { useLocation, useSearchParams } from "react-router-dom";

const Dashboard = () => {
    const [params] = useSearchParams()
    const page = params.get('page')
    const pageSize =params.get('page_size')

    const location= useLocation()
    //console.log('location', location.pathname)

    return (  
        <>
           <h1>Dashboard</h1>
           page: {page} <br />
           pageSize: {pageSize}

        </>
    );
}
 
export default Dashboard;