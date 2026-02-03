import React from 'react'
import { setLocalStorage } from '../../utils/localStorage'

const Header = ({data}) => {

  const logOutUser=()=>{
localStorage.removeItem('loggedInUser')
 window.location.reload()
  }
  return (
    <div className='flex items-end justify-between'>
        <h1 className='text-2xl font-semibold'>Hello <br/> <span className='text-3xl font-semibold'>{data?.firstName || "Admin"} ✋</span></h1>
        <button 
        onClick={logOutUser}
        className='bg-red-500 text-lg font-medium text-white px-5 py-2 rounded-sm'>Logout</button>
    </div>
  )
}

export default Header