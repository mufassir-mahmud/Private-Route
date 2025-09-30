import React, { use } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { Link, Navigate, useLocation } from 'react-router';

const PrivateRoutes = ({children}) => {
    const {user, loader} = use(AuthContext);
    const location = useLocation();
    console.log(location)
    if(loader){
       return <span class="loading loading-spinner text-primary"></span>
    }
    if(!user){
        return <Navigate state={location.pathname} to={"/login"}></Navigate>
    }
    return children;
    
};

export default PrivateRoutes;