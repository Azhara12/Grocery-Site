import React from 'react'
import Heading from '../Heading/Heading'
import { FaHeart, FaLeaf, FaSeedling, FaShieldAlt } from 'react-icons/fa'
import Basket from '../../assets/basket-full-vegetables.png'

const Value = [
  {
    id: 1,
    title: "Trust",
    para: "It is a long established fact that a reader will be distracted by the readable.",
    icon: <FaHeart />
  },
  {
    id: 2,
    title: "Always Fresh",
    para: "It is a long established fact that a reader will be distracted by the readable.",
    icon: <FaLeaf />
  },
  {
    id: 3,
    title: "Food Safety",
    para: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    icon: <FaShieldAlt />
  },
  {
    id: 4,
    title: "100% Organic",
    para: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    icon: <FaSeedling />
  }
];

const Values = () => {

  // Left column: icon right, text left
  const LeftValues = Value.slice(0, 2).map(item => {
    return (
      <div className='flex items-center md:flex-row-reverse gap-5 mt-15' key={item.id}>
        <div>
          <span className='flex justify-center items-center text-3xl text-white bg-gradient-to-b from-orange-400 to-orange-500 w-16 h-16 rounded-full'>
            {item.icon}
          </span>
        </div>
        <div className='md:text-right'>
          <h3 className='text-zinc-800 text-2xl font-bold'>{item.title}</h3>
          <p className='text-zinc-600 mt-2'>{item.para}</p>
        </div>
      </div>
    )
  })

  // Right column: icon left, text right
 const RightValues = Value.slice(2).map(item => {
  return (
    <div className='flex items-center flex-row gap-5 mt-15' key={item.id}>
      {/* Icon on left, vertically centered */}
      <div>
        <span className='flex justify-center items-center text-3xl text-white bg-gradient-to-b from-orange-400 to-orange-500 w-16 h-16 rounded-full'>
          {item.icon}
        </span>
      </div>
      {/* Text on right */}
      <div className='text-left'>
        <h3 className='text-zinc-800 text-2xl font-bold'>{item.title}</h3>
        <p className='text-zinc-600 mt-2'>{item.para}</p>
      </div>
    </div>
  )
})


  return (
    <section className='py-20'>
      <div className='max-w-[1400px] mx-auto px-6 md:px-10'>
        <Heading highlight="Our" heading="Values" />

        <div className='flex flex-col md:flex-row justify-between items-center gap-10  md:gap-5 mt-10'>

          {/* Left cards */}
          <div className='md:min-h-100 flex flex-col justify-between w-full md:w-1/4'>
            {LeftValues}
          </div>

          {/* Center image */}
          <div className='w-full md:w-1/2 flex justify-center'>
            <img src={Basket} alt="basket" className='w-full max-w-sm' />
          </div>

          {/* Right cards */}
          <div className='md:min-h-100 flex flex-col justify-between w-full md:w-1/4'>
            {RightValues}
          </div>

        </div>
      </div>
    </section>
  )
}

export default Values
