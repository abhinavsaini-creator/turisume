import React from 'react'
import { Link } from 'react-router-dom'
import Middle from './Middle'
import Tourtitle from './Tourtitle'
import Footer from './Footer'

function Navbar() {
    return (
        <>
            <div className='w-full bg-blue-200 h-15'>
                <h1 className='font-sans text-3xl flex leading-relaxed travelo'>Travelo</h1>
                <div className='divlist'>  <ul className=' flex list '>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/about">About</Link></li>
                    <li><Link to="/contact">Contact</Link>  </li>
                    <li><Link to="/destination">Destination</Link> </li>
                </ul>
                </div>
            </div>

        </>
    )
}

export default Navbar