import React from 'react'
import Signup from './Signup'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from "react-hook-form"
import axios from 'axios'
import { toast } from 'react-toastify'
import { useAuth } from '../context/AuthProvider'
const Login = () => {
    const [, setAuthUser] = useAuth()
    const navigate = useNavigate()
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm()

    const onSubmit = async (data) => {
        const backendData = {
            email: data.email,
            password: data.password
        }
        console.log(data)
        try {
            const res = await axios.post("http://localhost:8000/user/login", backendData);
            if (res.data) {
                toast.success("login successfull ")
                localStorage.setItem("users", JSON.stringify(res.data))
                setAuthUser(res.data)
                document.getElementById('my_modal_3')?.close();
                navigate('/')
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message)
        }
    }


    return (
        <div className=''>{/* You can open the modal using document.getElementById('ID').showModal() method */}
            <dialog id="my_modal_3" className="modal ">
                <div className="modal-box w-90">
                    <form method="dialog">
                        {/* if there is a button in form, it will close the modal */}
                        <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
                    </form>
                    <h3 className="font-bold font-serif -mt-3 text-center text-2xl">Login </h3>
                    <div className="grid ">
                        <form action="" onSubmit={handleSubmit(onSubmit)}>
                            <label className='font-serif'>Email :</label><br />
                            <input {...register("email", { required: "Email is required" })} className='border-2 font-serif rounded-md px-2 p-1 mt-2 mb-3 w-full' type="text" placeholder='Enter a name..' /><br />
                            {errors.email && <p role="alert" className='text-xs text-red-500'>{errors.email.message}</p>}
                            <label className='font-serif ' >Password :</label><br />
                            <input {...register("password", { required: "password is required" })} className='border-2 font-serif rounded-md px-2 p-1 mt-2 w-full' type='password' placeholder='Enter a password.. ' />
                            {errors.password && <p role="alert" className='text-xs text-red-500'>{errors.password.message}</p>}
                            <p className="font-serif mt-2"> <input type="checkbox" name="" id="" /> Not Register ? <span className='font-serif text-blue-600 hover:underline'><Link to='/signup' onClick={() => document.getElementById('my_modal_3').close()}> Signup</Link></span></p>
                            <button type="submit" className='font-serif w-full mt-2 border-2 rounded-md p-1 bg-green-400'>submit</button>
                        </form>
                    </div>
                </div>
            </dialog></div>
    )
}

export default Login