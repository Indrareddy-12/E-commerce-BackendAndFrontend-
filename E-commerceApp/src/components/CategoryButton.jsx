import React, { useReducer } from 'react'

const CategoryButton = ({category,onClick}) => {
    
    console.log('categories ..',category)
  return (
    <div className=' '>
      <button onClick={onClick} className='border px-2 hover:bg-cyan-950 active:scale-x-90 transition-transform mt-2 mx-2 ml-14 rounded-xl bg-cyan-900 text-white'>{category}</button>
    </div>
  )
}

export default CategoryButton
 