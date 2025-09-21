import { Search } from 'lucide-react'
import React from 'react'

const Header = () => {
  return (
    <div className='fixed top-0 left-0 w-full bg-white z-10'>
        <div className='flex items-center justify-between px-6 py-4 border-b'>

            <div className='flex items-center'>
                <div className='h-2 w-2 bg-violet-300 rounded-full mr-2'>
                    <h1 className='lext-lg font-bold text-gray-700'>Project M</h1>
                </div>
            </div>



            <div className='flex items-center gap-2 w-full max-w-xl'>
                <div className='flex items-center bg-violet-100 px-4 py-2 rounded-lg w-full'>
                    <Search/>
                </div>
            </div>

        </div>
    </div>
  )
}

export default Header