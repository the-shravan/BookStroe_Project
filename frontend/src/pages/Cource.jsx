import React, { useEffect, useState } from 'react'
import axios from 'axios'

const Cource = () => {
    const [data, setData] = useState([])


    useEffect(() => {
        const featchData = async () => {
            const res = await axios.get("https://dummyjson.com/products");
            console.log(res.data.products);
            setData(res.data.products);
        }
        featchData()
    }, [])
    return (
        <div className='w-full h-full mx-auto gap-5 mt-16 px-4 bg-white dark:bg-slate-900 grid sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5'>
            {data.map((items) => <div key={items.id}><CardItems thumbnail={items.thumbnail} description={items.description} title={items.title} /></div>)}
        </div>
    )
}
function CardItems(props) {
    return (
        <>
            <div className="w-full bg-white dark:bg-slate-900">
                <div className="card bg-white dark:bg-slate-800 text-black dark:text-white w-full shadow-lg">
                    <figure>
                        <img
                            src={props.thumbnail}
                            alt="Shoes" className='w-1/2 h-30' />
                    </figure>
                    <div className="card-body">
                        <h2 className="card-title line-clamp-1">{props.title} <sup> {props.rating} </sup> </h2>
                        <p className='line-clamp-1'>{props.description}</p>
                        <div className="card-actions justify-end">
                            <button className="  btn" >Buy Now</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default Cource