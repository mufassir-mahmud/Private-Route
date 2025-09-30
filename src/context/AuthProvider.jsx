import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import { auth } from './../../firebase-init';
import { GoogleAuthProvider } from 'firebase/auth';

const AuthProvider = ({children}) => {
    const[loader, setLoader] = useState(true)
    const [user,setUser] = useState(null);
const googleProvider = new  GoogleAuthProvider();
const createUser = (email,password) =>{
    setLoader(true);
    return createUserWithEmailAndPassword(auth,email,password);
    
}
const signInGoogle = () =>{
    setLoader(true);
    return signInWithPopup(auth,googleProvider)
}
const signInUser = (email,password) =>{
   setLoader(true);
    return signInWithEmailAndPassword(auth,email,password);
    
};

const signOutUser = () => {
    setLoader(true);
    return  signOut(auth);
    
}

  useEffect(() =>{
const unSubscribe = onAuthStateChanged(auth, (currentUser) =>{
    console.log(currentUser);
    setUser(currentUser);
    setLoader(false)
})
return () =>{
    unSubscribe();
}
},[])
    
    
    const userInfo = {
        user,
        loader,
        createUser,
        signInUser,
        signOutUser,
        signInGoogle
    }
    return (
        <AuthContext value={userInfo}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;