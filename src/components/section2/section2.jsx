import React from 'react'
import { Zap, Shield, TrendingUp, Users } from 'lucide-react'

const Section2 = () => {
  const features = [
    { icon: Zap, title: 'Lightning Fast', desc: 'Instant transactions and real-time updates' },
    { icon: Shield, title: 'Secure', desc: 'Bank-level security for your data' },
    { icon: TrendingUp, title: 'Analytics', desc: 'Track your finances with insights' },
    { icon: Users, title: 'Community', desc: 'Connect with millions of users' },
  ]

  return (
    <div className='h-screen w-full bg-gradient-to-b from-gray-900 via-slate-800 to-black flex flex-col items-center justify-center px-8'>
      {/* Header */}
      <div className='text-center mb-16 max-w-3xl'>
        <h2 className='text-6xl font-bold text-white mb-6'>Why Choose Us?</h2>
        <p className='text-xl text-gray-400'>Experience the future of digital banking with cutting-edge features designed for your success</p>
      </div>

      {/* Features Grid */}
      <div className='grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 max-w-5xl'>
        {features.map((feature, idx) => {
          const IconComponent = feature.icon
          return (
            <div key={idx} className='bg-gradient-to-br from-slate-700 to-slate-900 p-8 rounded-2xl hover:from-slate-600 hover:to-slate-800 transition duration-300 cursor-pointer group'>
              <div className='mb-4 p-3 bg-blue-500 rounded-lg w-fit group-hover:bg-blue-600 transition'>
                <IconComponent size={32} color='white' />
              </div>
              <h3 className='text-xl font-semibold text-white mb-2'>{feature.title}</h3>
              <p className='text-sm text-gray-400'>{feature.desc}</p>
            </div>
          )
        })}
      </div>

      {/* CTA Button */}
      <button className='bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-bold py-4 px-12 rounded-full text-lg transition duration-300 shadow-lg hover:shadow-2xl transform hover:scale-105'>
        Get Started Today
      </button>

      {/* Floating Elements */}
      <div className='absolute top-20 right-10 w-32 h-32 bg-blue-500 rounded-full blur-3xl opacity-20'></div>
      <div className='absolute bottom-20 left-10 w-40 h-40 bg-cyan-500 rounded-full blur-3xl opacity-20'></div>
    </div>
  )
}

export default Section2
