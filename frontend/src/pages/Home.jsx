import React, { useState } from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import axios from 'axios';
import SliderLib from "react-slick";
import { useEffect } from 'react';
const Slider = SliderLib.default || SliderLib;

const Home = () => {
    const [book, setBook] = useState([])

    useEffect(() => {
        const getBook = async () => {
            try {
                const res = await axios.get('http://localhost:8000/book');
                console.log(res.data);
                setBook((res.data.data || []).slice(0, 8))
            } catch (error) {
                console.log(error)
            }
        }
        getBook()
    }, [])

    const settings = {
        dots: false,
        arrows: false,
        infinite: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
        pauseOnHover: false,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 1,
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                }
            }
        ]
    };



    return (
        <div className='w-full mx-auto '>
            <div className="hero text-black dark:text-white bg-white dark:bg-slate-900 min-h-screen transition-colors duration-300">
                <div className="hero-content flex-col md:flex-row-reverse  gap-10 md:px-10">
                    <div className="w-full md:w-auto flex justify-center shrink-0">
                        <div className="hover-3d">
                            {/* content */}
                            <figure className="w-56 md:w-70 rounded-2xl overflow-hidden shadow-xl  mt-15 rounded-tl-2xl">
                                <img src="/Shravann.jpg" alt="3D card" className="w-full h-auto object-cover" />
                            </figure>
                            {/* 8 empty divs needed for the 3D effect */}
                            <div></div>
                            <div></div>
                            <div></div>
                            <div></div>
                            <div></div>
                            <div></div>
                            <div></div>
                            <div></div>
                        </div>
                    </div>
                    <div>
                        <h1 className="text-5xl font-bold">Box Office News!</h1>
                        <p className="py-6">
                            Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
                            quasi. In deleniti eaque aut repudiandae et a id nisi.
                        </p>
                        <button className="btn btn-primary">Get Started</button>
                    </div>
                </div>
            </div>

            <div className="slick_card">
                {book.length > 0 && (
                    <Slider {...settings}>
                        {book.map((item) => <div key={item._id || item.id}><Card image={item.image} title={item.title} rating={item.rating} description={item.description} /></div>)}
                    </Slider>
                )}

            </div>
        </div>
    )
}


function Card(props) {
    return (
        <>
            <div className="w-full bg-white dark:bg-slate-900">
                <div className="card bg-white dark:bg-slate-800 text-black dark:text-white w-full shadow-sm">
                    <figure>
                        <img
                            src={props.image}
                            alt="Shoes" className='w-1/2 h-30 mt-5' />
                    </figure>
                    <div className="card-body">
                        <h2 className="card-title line-clamp-1">{props.title} <sup> {props.rating} </sup> </h2>
                        <p className='line-clamp-1'>{props.description}</p>
                        <div className="card-actions justify-end">
                            <button className="  btn">Buy Now</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}


export default Home