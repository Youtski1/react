import { useEffect, useState } from "react";
import { jsx } from "react/jsx-runtime";


function useUserProfile() {

    const getUser = (name) => {
        const foundUser = localStorage.getItem(name)
        if (foundUser){
            return JSON.parse(foundUser)
        }
    };

    const newUser = (name) => {
        const newUser = {isLogined: true} 
        localStorage.setItem(name, JSON.stringify(newUser))
    }

    const joinUser = (name) => localStorage.setItem(name,  JSON.stringify({isLogined: true}))
    const leaveUser = (name) => {
        console.log(name)
        localStorage.setItem(name, JSON.stringify({isLogined: false}) 
    )}

    return [getUser, newUser, joinUser, leaveUser]
}                                               

export default useUserProfile;