import React from 'react'
import LeftContent from "./LeftContent";
import RightContent from './RightContent'
const Page1 = () => {
  const users = [
    { color: '#FF6B6B', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=500&fit=crop', tag: 'Premium' },
    { color: '#4ECDC4', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop', tag: 'Standard' },
    { color: '#45B7D1', img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=500&fit=crop', tag: 'Basic' },
  ]

  return (
    <div className='py-10 flex item-center gap-10 px-18 h-[90vh]'>
      <LeftContent />
      <RightContent users={users} />
    </div>
  )
}

export default Page1
