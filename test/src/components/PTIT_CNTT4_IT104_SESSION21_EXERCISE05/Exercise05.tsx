import React from 'react'

export default function Exercise05() {
  return (
    <div className='w-[300px] h-[300px] bg-blue-200 rounded-[8px] relative flex items-center justify-center'>
      <div className='w-[250px] h-[250px] bg-blue-300 rounded-[8px] p-4'>
        Relative parent
        <div className='w-[110px] h-[35px] bg-blue-500 absolute bottom-6.5 left-6.5 text-white p-1 rounded-[8px]'>Absolute child</div>
      </div>
    </div> 
  )
}