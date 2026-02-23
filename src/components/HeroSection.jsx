import React, { useEffect, useState } from 'react'

function HeroSection() {
      const images = [
    'construction1.jpg',
    'construction2.jpg',
    'construction3.jpg']

  const [count, setCount] = useState(0)

  // const prevButton = () => {
  //   if (count - 1 < 0)
  //     setCount(2)
  //   else
  //     setCount(prev => prev - 1)
  // }

  // const nextButton = () => {
  //   if (count + 1 > 2)
  //     setCount(0)
  //   else
  //     setCount(prev => prev + 1)
  // }

  useEffect(()=>{
    const id = setInterval(()=>{
      setCount(prev => (prev+1) % images.length)
    },2000)

    return () => clearInterval(id);
  },[])

  return (
          <section className='relative'>
          {/* <div className='absolute inset-0 flex items-center pointer-events-none z-20'>
            <button className='pointer-events-auto'
            onClick={prevButton}>
            <img src="back.png" alt="next arrow" className='md:h-[12vh] h-[7vh] ml-5 cursor-pointer'/></button>
          </div> */}

          <img src={images[count]}
          alt="Construction image" 
          className='w-full h-[30vh] md:h-[50vh] object-cover opacity-50  pointer-events-none'/>


          {/* <div className='absolute inset-0 flex justify-end pointer-events-none'>
            <button className='z-20 pointer-events-auto'
            onClick={nextButton}
            ><img src="next.png" alt="next arrow" className='md:h-[10vh] h-[5vh] mr-5'/></button>
          </div> */}

        <div className='absolute inset-0 flex flex-col text-center py-5 z-10'>
          <b>
            <h1 className='text-xl md:text-6xl py-4'>Building Your Future</h1>
            <p className="md:text-4xl">Expert craftsmanship and innovative design for your dream home.</p>
          </b>
        </div>
      </section>
  )
}

export default HeroSection