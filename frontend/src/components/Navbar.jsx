import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
        <ul className='flex justify-between px-15 bg-blue-500 text-white p-3 rounded-2xl font-medium'>
            <div className='flex gap-5'>
            <li className=' cursor-pointer'><Link to={"/"}>Home</Link></li>
            <li className=' cursor-pointer'><Link to={"/Createcard"}>Create Health Card</Link></li>
            <li className=' cursor-pointer'><Link to={"/viewcard"}>View Health Card</Link></li>

            </div>
            <div className="">
            <li className=' cursor-pointer'>LogOut</li>
            </div>
        </ul>
    </div>
  )
}

export default Navbar