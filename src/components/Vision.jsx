import React from 'react'

function Vision() {
  return (
    <section className='flex justify-evenly md:mt-20 h-[30vh] md:px-20'>
      <div className='flex flex-col justify-center md:gap-5 gap-3'>
        <b><h1 className='text-center md:text-4xl text-2xl'>Our Vision</h1></b>
        <p className='md:text-2xl text-sm md:mx-20  mx-10 text-center'>To become a reliable name in real estate by delivering value,
        integrity, and excellence in every deal we make.</p>
      </div>
      <div className='flex justify-center items-center mx-5'>
        <img src="vision.jpg" alt="img" 
        className='md:h-[30vh] h-[10vh] md:w-[40vw] w-[80vw] rounded-2xl hover:scale-105'/>
      </div>
    </section>
  )
}

export default Vision