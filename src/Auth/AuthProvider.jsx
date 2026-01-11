import React, { createContext, useEffect, useState } from "react";
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut, updateProfile, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { auth } from '../Firebase/firebase.config';
export const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
    const [user,setUser] = useState(null);
 
 function handleRegister(email,password){
    return createUserWithEmailAndPassword(auth,email,password)
    }

    function handleLogin(email,password){
        return signInWithEmailAndPassword(auth,email,password)
    }

    function handleSignOut(){
      return signOut(auth);
    }

    //Observe User State
useEffect(()=>{
    const unSubscribe = onAuthStateChanged(auth,(currentUser)=>{
          setUser(currentUser);
          
         
    })
    return () => {
        unSubscribe();
    }
},[])

  //add displayname & ProfileURl
  function insertInfo(profile){
   return updateProfile(auth.currentUser,profile)
  }


    const authInfo = {
        handleRegister,
        user,setUser,
       handleLogin,
       insertInfo,
       handleSignOut,
    }
    
 
 return (<AuthContext.Provider value={authInfo}>
    {children}
  </AuthContext.Provider>);
};

export default AuthProvider;
