import React from 'react'
import { MoveRight } from 'lucide-react'
import RightCard from './RightCard.jsx'

const RightContent = (props) => {
  console.log(props.users);

  return (
    <div 
      id='right' 
      className='h-full flex rounded-4xl overflow-x-auto flex-nowrap gap-10 p-6 w-2/3 items-center'
    >
      {props.users.map((elem, idx) => {
        return (
          <RightCard
            key={idx}
            color={elem.color}
            id={idx}
            img={elem.img}
            tag={elem.tag}
          />
        )
      })}

      <div className='shrink-0 flex items-center justify-center h-20 w-20 bg-black rounded-full hover:bg-gray-800 transition'>
        <MoveRight size={40} color='white' />
      </div>
    </div>
  )
}

export default RightContent
