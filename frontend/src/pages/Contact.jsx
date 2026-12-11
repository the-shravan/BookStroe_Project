import React, { useState } from 'react'
import { useForm } from 'react-hook-form'

const Contact = () => {
    const [submitted, setSubmitted] = useState(false)

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        defaultValues: {
            name: '',
            email: '',
            subject: '',
            message: '',
        },
    })

    const onSubmit = (data) => {
        console.log('Contact form submitted:', data)
        setSubmitted(true)
        reset()
    }

    return (
        <section className="min-h-screen pt-24 pb-16 px-4 md:px-10 bg-gray-50 dark:bg-slate-900 text-black dark:text-white transition-colors duration-300">
            <div className="max-w-6xl mx-auto">
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <span className="badge badge-primary badge-outline mb-3">Get In Touch</span>
                    <h1 className="text-3xl md:text-5xl font-bold font-serif mb-3">
                        Contact Us
                    </h1>
                    <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base">
                        Have a question about books, courses, or your order? Send us a message and our team will respond within 24 hours.
                    </p>
                </div>

                <div className="grid md:grid-cols-5 gap-8 items-start">
                    <div className="md:col-span-2 space-y-5 bg-white dark:bg-slate-800 p-6 md:p-8 rounded-2xl shadow-md border border-gray-200 dark:border-slate-700">
                        <h2 className="text-xl font-bold font-serif">Contact Information</h2>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                            Reach out directly through any of the channels below.
                        </p>

                        <div className="space-y-4 pt-2">
                            <div className="flex items-start gap-3">
                                <div className="p-2.5 rounded-lg bg-primary/10 text-primary shrink-0">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">Email</p>
                                    <p className="font-medium text-sm">support@bookstore.com</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <div className="p-2.5 rounded-lg bg-primary/10 text-primary shrink-0">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">Phone</p>
                                    <p className="font-medium text-sm">+91 98765 43210</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <div className="p-2.5 rounded-lg bg-primary/10 text-primary shrink-0">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">Address</p>
                                    <p className="font-medium text-sm">Connaught Place, New Delhi, India</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <div className="p-2.5 rounded-lg bg-primary/10 text-primary shrink-0">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">Working Hours</p>
                                    <p className="font-medium text-sm">Mon – Sat: 9:00 AM – 7:00 PM</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="md:col-span-3 bg-white dark:bg-slate-800 p-6 md:p-8 rounded-2xl shadow-md border border-gray-200 dark:border-slate-700">
                        <h2 className="text-xl font-bold font-serif mb-5">Send a Message</h2>

                        {submitted && (
                            <div role="alert" className="alert alert-success mb-5 text-sm">
                                <span>Thank you! Your message has been sent successfully.</span>
                                <button
                                    type="button"
                                    onClick={() => setSubmitted(false)}
                                    className="btn btn-xs btn-ghost"
                                >
                                    ✕
                                </button>
                            </div>
                        )}

                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                            <div className="grid sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Full Name</label>
                                    <input
                                        type="text"
                                        placeholder="Your name"
                                        className="input input-bordered w-full bg-white dark:bg-slate-900 border-gray-300 dark:border-slate-600"
                                        {...register('name', { required: 'Name is required' })}
                                    />
                                    {errors.name && (
                                        <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">Email Address</label>
                                    <input
                                        type="email"
                                        placeholder="you@example.com"
                                        className="input input-bordered w-full bg-white dark:bg-slate-900 border-gray-300 dark:border-slate-600"
                                        {...register('email', {
                                            required: 'Email is required',
                                            pattern: {
                                                value: /^\S+@\S+\.\S+$/,
                                                message: 'Enter a valid email address',
                                            },
                                        })}
                                    />
                                    {errors.email && (
                                        <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
                                    )}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Subject</label>
                                <input
                                    type="text"
                                    placeholder="How can we help?"
                                    className="input input-bordered w-full bg-white dark:bg-slate-900 border-gray-300 dark:border-slate-600"
                                    {...register('subject', { required: 'Subject is required' })}
                                />
                                {errors.subject && (
                                    <p className="text-red-500 text-xs mt-1">{errors.subject.message}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Message</label>
                                <textarea
                                    rows="4"
                                    placeholder="Write your message here..."
                                    className="textarea textarea-bordered w-full bg-white dark:bg-slate-900 border-gray-300 dark:border-slate-600"
                                    {...register('message', {
                                        required: 'Message is required',
                                        minLength: {
                                            value: 10,
                                            message: 'Message must be at least 10 characters',
                                        },
                                    })}
                                />
                                {errors.message && (
                                    <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>
                                )}
                            </div>

                            <button type="submit" className="btn btn-primary w-full sm:w-auto px-8">
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Contact
