import React from 'react'

const NewTask = ({data}) => {
  return (
     <div className="shrink-0 h-full w-75 p-5 bg-purple-400 rounded-xl ">
        <div className="flex justify-between items-center">
          <h3 className="bg-red-600 text-sm px-3 py-1 rounded-xl">{data.category}</h3>
          <h4 className="text-sm">{data.date}</h4>
        </div>

        <h2 className="mt-5 text-2xl font-semibold">{data.title}</h2>
        <p className="text-sm mt-1">
        {data.description}
        </p>
        <div className='flex justify-between mt-4'>
          <button className='bg-green-500 py-1 px-2 text-sm rounded-2xl border-2 border-white' >Mark as Completed</button>
           <button className='bg-green-500  py-1 px-2 text-sm rounded-2xl border-2 border-white' >Mark as Failed</button>
        </div>
      </div>
  )
}

export default NewTask