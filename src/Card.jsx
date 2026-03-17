import React from 'react'
import { item } from './data'
import Navbar from './Navbar'
import Tourtitle from './Tourtitle'

function Card() {
    return (
        <>

            <div className='maincard gap-9 rounded-2xl'>
                {
                    item.map((items) => (

                        <div className='card rounded-2xl border-2'>
                            <div className='cardimage rounded-2xl'>
                                <img src={items.imgSrc} className='h-full rounded-2xl' />
                            </div>
                            <h1 className='text-center text-3xl bg-amber-400 rounded-4xl italic font-bold'>{items.name}</h1>
                            <h1 className='text-center text-2xl rounded-4xl bg-amber-200'>{items.book}</h1>
                            <button className='text-center  button rounded-2xl text-white bg-black'>{items.rs}</button>

                        </div>

                    ))


                }

            </div>

        </>
    )
}

export default Card