import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from "react-hook-form"
import axios from 'axios'
import { toast } from "react-toastify";
import { useAuth } from '../context/AuthProvider';


const Signup = () => {
    const [, setAuthUser] = useAuth();
    const navigate = useNavigate();
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm()

    const onSubmit = async (data) => {
        const backendData = {
            username: data.username,
            email: data.email,
            password: data.password
        }

        try {
            const res = await axios.post("http://localhost:8000/user/signup", backendData, {
                timeout: 10000
            })
            console.log(res.data)
            if (res.data) {
                toast.success("Sugnup successfully! ");
                localStorage.setItem("users", JSON.stringify(res.data));
                setAuthUser(res.data);
                navigate('/');
            }
        } catch (err) {
            toast.error(err.response?.data?.message || err.message)
        }
    }


    return (
        <div className="min-h-screen flex items-center justify-center dark:bg-slate-900 px-4 pt-20 pb-10 transition-colors duration-300">
            <div className="bg-white dark:bg-slate-800 text-black dark:text-white w-full max-w-md rounded-2xl shadow-xl p-6 relative border border-gray-200 dark:border-slate-700">
                <Link
                    to="/"
                    className="btn btn-sm btn-circle btn-ghost absolute right-3 top-3"
                >
                    ✕
                </Link>
                <h3 className="font-bold font-serif text-center text-2xl">Signup</h3>
                <form className="space-y-3" onSubmit={handleSubmit(onSubmit)}>
                    <div>
                        <label className="font-serif block mb-1">Name :</label>
                        <input
                            className="border-2 border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-900 font-serif rounded-md px-3 py-1.5 w-full"
                            type="text"
                            name="name"
                            placeholder="Enter your name.."
                            {...register("username", { required: "name is required" })}
                        />
                        {errors.username && <p role="alert" className='text-xs text-red-500' >{errors.username.message}</p>}
                    </div>
                    <div>
                        <label className="font-serif block mb-1">Email :</label>
                        <input
                            className="border-2 border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-900 font-serif rounded-md px-3 py-1 w-full"
                            type="email"
                            name='email'
                            placeholder="Enter your email.."
                            {...register("email", { required: "Email is required" })}
                        />
                        {errors.email && <p role="alert" className='text-xs text-red-500' >{errors.email.message}</p>}
                    </div>
                    <div>
                        <label className="font-serif block mb-1">Password :</label>
                        <input
                            className="border-2 border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-900 font-serif rounded-md px-3 py-1 w-full"
                            type="password"
                            name='password'
                            placeholder="Enter your password.."
                            {...register("password", { required: "password is required" })}
                        />
                        {errors.password && <p role="alert" className='text-xs text-red-500'>{errors.password.message}</p>}
                    </div>
                    <p className="font-serif text-sm pt-1">
                        Already registered?{" "}
                        <button
                            type="button"
                            onClick={() => {
                                navigate('/');
                                document.getElementById('my_modal_3')?.showModal();
                            }}
                            className="text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                        >
                            Login
                        </button>
                    </p>
                    <button
                        type="submit"
                        className="font-serif w-full mt-2 border-2 border-green-500 rounded-md py-1 bg-green-400 hover:bg-green-500 text-black font-semibold cursor-pointer"
                    >
                        Signup
                    </button>
                </form>
            </div>
        </div>
    )
}

export default Signup