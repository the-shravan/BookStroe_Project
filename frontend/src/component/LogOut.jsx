import React, { useState } from 'react'
import { useAuth } from '../context/AuthProvider'
import { toast } from 'react-toastify'

const LogOut = () => {
    const [authUser, setAuthUser] = useAuth()
    function handleLogOut() {
        try {
            setAuthUser(undefined)
            localStorage.removeItem('users')
            toast.success("Logout successfull")
        } catch (error) {
            toast.error(error.message)
        }
    }

    return (
        <div>
            <button onClick={handleLogOut} className='text-white px-2 bg-red-500 rounded py-1 '>LogOut</button>
        </div>
    )
}

export default LogOut