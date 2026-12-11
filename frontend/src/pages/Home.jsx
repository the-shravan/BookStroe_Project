import React from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import SliderLib from "react-slick";
const Slider = SliderLib.default || SliderLib;

const Home = () => {

    const books = [
        {
            id: 1,
            title: "The Alchemist",
            author: "Paulo Coelho",
            category: "Fiction",
            price: 299,
            oldPrice: 399,
            rating: 4.8,
            image: "https://covers.openlibrary.org/b/isbn/9780061122415-L.jpg",
            description: "A journey of dreams and self-discovery."
        },
        {
            id: 2,
            title: "Atomic Habits",
            author: "James Clear",
            category: "Self Help",
            price: 349,
            oldPrice: 499,
            rating: 4.9,
            image: "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg",
            description: "Build good habits and break bad ones."
        },
        {
            id: 3,
            title: "Rich Dad Poor Dad",
            author: "Robert Kiyosaki",
            category: "Finance",
            price: 279,
            oldPrice: 399,
            rating: 4.7,
            image: "https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg",
            description: "Learn financial education and wealth building."
        },
        {
            id: 4,
            title: "The Psychology of Money",
            author: "Morgan Housel",
            category: "Finance",
            price: 320,
            oldPrice: 450,
            rating: 4.8,
            image: "https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg",
            description: "Understand money and human behaviour."
        },
        {
            id: 5,
            title: "Ikigai",
            author: "Hector Garcia",
            category: "Self Help",
            price: 249,
            oldPrice: 349,
            rating: 4.6,
            image: "https://covers.openlibrary.org/b/isbn/9780143130727-L.jpg",
            description: "Discover the Japanese secret to a long life."
        },
        {
            id: 6,
            title: "Think and Grow Rich",
            author: "Napoleon Hill",
            category: "Motivation",
            price: 199,
            oldPrice: 299,
            rating: 4.5,
            image: "https://covers.openlibrary.org/b/isbn/9781585424337-L.jpg",
            description: "Learn the principles of success and wealth."
        },
        {
            id: 7,
            title: "Deep Work",
            author: "Cal Newport",
            category: "Productivity",
            price: 329,
            oldPrice: 449,
            rating: 4.7,
            image: "https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg",
            description: "Improve focus and productive working."
        },
        {
            id: 8,
            title: "The 5 AM Club",
            author: "Robin Sharma",
            category: "Motivation",
            price: 299,
            oldPrice: 399,
            rating: 4.4,
            image: "https://covers.openlibrary.org/b/isbn/9781443456623-L.jpg",
            description: "Transform your life with a morning routine."
        },
        {
            id: 9,
            title: "Wings of Fire",
            author: "A. P. J. Abdul Kalam",
            category: "Biography",
            price: 220,
            oldPrice: 320,
            rating: 4.9,
            image: "https://covers.openlibrary.org/b/isbn/9788173711466-L.jpg",
            description: "The inspiring autobiography of Dr. Kalam."
        },
        {
            id: 10,
            title: "The Power of Your Subconscious Mind",
            author: "Joseph Murphy",
            category: "Self Help",
            price: 189,
            oldPrice: 299,
            rating: 4.6,
            image: "https://covers.openlibrary.org/b/isbn/9780131464104-L.jpg",
            description: "Understand the power of your mind."
        },
        {
            id: 11,
            title: "The Lean Startup",
            author: "Eric Ries",
            category: "Business",
            price: 399,
            oldPrice: 499,
            rating: 4.5,
            image: "https://covers.openlibrary.org/b/isbn/9780307887894-L.jpg",
            description: "Learn how to build successful startups."
        },
        {
            id: 12,
            title: "Zero to One",
            author: "Peter Thiel",
            category: "Business",
            price: 299,
            oldPrice: 399,
            rating: 4.7,
            image: "https://covers.openlibrary.org/b/isbn/9780804139298-L.jpg",
            description: "Learn innovative thinking and entrepreneurship."
        },
        {
            id: 13,
            title: "The Hobbit",
            author: "J. R. R. Tolkien",
            category: "Fantasy",
            price: 349,
            oldPrice: 499,
            rating: 4.8,
            image: "https://covers.openlibrary.org/b/isbn/9780547928227-L.jpg",
            description: "An adventurous journey through a fantasy world."
        },
        {
            id: 14,
            title: "Harry Potter",
            author: "J. K. Rowling",
            category: "Fantasy",
            price: 399,
            oldPrice: 599,
            rating: 4.9,
            image: "https://covers.openlibrary.org/b/isbn/9780590353427-L.jpg",
            description: "Experience the magical world of Hogwarts."
        },
        {
            id: 15,
            title: "The Intelligent Investor",
            author: "Benjamin Graham",
            category: "Finance",
            price: 449,
            oldPrice: 599,
            rating: 4.6,
            image: "https://covers.openlibrary.org/b/isbn/9780060555665-L.jpg",
            description: "Learn the fundamentals of value investing."
        }
    ];

    const settings = {
        dots: true,
        arrows: false,
        infinite: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
        pauseOnHover: true,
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
                    <div className=" w-[90%]  h-40">
                        <div className="hover-3d ">
                            {/* content */}
                            <figure className="max-w-100 rounded-2xl">
                                <img src="/Shravann.jpg" alt="3D card" />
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
                <Slider {...settings} >
                    {books.map((item) => <div key={item.id}><Card className='grid   sm:grid-cols-2 md:grid-cols-3 ' image={item.image} title={item.title} rating={item.rating} description={item.description} /></div>)}
                </Slider>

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