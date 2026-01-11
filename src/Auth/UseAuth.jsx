import React, { useContext } from 'react';
import { AuthContext } from './AuthProvider';

const UseAuth = () => {

    const authInfo = useContext(AuthContext);
    console.log(authInfo);
    return authInfo || {
        user:null,
        setUser:() => {},
        handleRegister: () => {},
        insertInfo: () => {},
        handleSignOut:()=> {},
    };
};

export default UseAuth;