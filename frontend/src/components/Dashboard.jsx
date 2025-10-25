import React from 'react'

const Dashboard = () => {
  return (
    <div>
        <ul className='flex justify-between px-15 bg-blue-500 text-white p-3 rounded-2xl font-medium'>
            <div className='flex gap-5'>
            <li className=' cursor-pointer'>Home</li>
            <li className=' cursor-pointer'>Add Patient</li>
            <li className=' cursor-pointer'>View health card</li>

            </div>
            <div className="">
            <li className=' cursor-pointer'>LogOut</li>
            </div>
        </ul>
    </div>
  )
}

export default Dashboard