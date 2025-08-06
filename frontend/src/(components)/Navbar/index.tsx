import React from 'react'
import {Search, Settings} from 'lucide-react'
import Link from 'next/link';

const Navbar = () => {
  return (
    <div className=' px-4 py-4 flex justify-between border-b-1 border-gray-300'>
      <div className=' flex items-center justify-between gap-8 cursor-pointer'>
        <div className='flex items-center h-min w-[200px] rounded hover:shadow-md'>
          <Search className='h-5 w-5 mx-2'/>
          <input type="search" placeholder='Search...' className='h-full w-full bg-gray-200 rounded outline-0 px-2 py-2' />
        </div>
      </div>
        <Link href='/settings' className='cursor-pointer'>
          <Settings className='h-9 w-9 p-2 rounded text-gray-800 hover:bg-gray-200'></Settings>
        </Link>
    </div>
  )
}

export default Navbar;