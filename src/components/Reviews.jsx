import { useState } from 'react'


function Reviews() {

      const review = [
    {
      name: "Ali",
      title:"An exceptional experience from start to finish.",
      description: "The team handled every detail with professionalism and discretion. Their market knowledge and attention to detail made the entire process seamless. Truly a premium real estate service."
    },
    {
      name: "Ahmed",
      title:"Trustworthy, transparent, and highly professional.",
      description: "From the first meeting to final documentation, everything was handled smoothly. We felt informed and confident at every step. Highly recommended for anyone looking for quality real estate services"
    },
    {
      name: "Usman",
      title:"They understand luxury real estate.",
      description: "The property options were carefully curated and aligned perfectly with our expectations. Their ability to understand lifestyle and investment value sets them apart."
    },
    {
      name: "Sarah",
      title:"A stress-free and refined buying experience",
      description: "What impressed us most was their honesty and commitment. No pressure, no hidden details—just expert guidance and excellent service."
    },
  ]

  const [count, setCount] = useState(0)

  const backArrow = () =>{
    if (count - 1 < 0)
      setCount(3)
    else
      setCount(prev => prev - 1)
  }

  const nextArrow = () => {
    if (count + 1 > 3)
      setCount(0)
    else
      setCount(prev => prev + 1)
  }

  return (
    <section className='md:my-20 my:10'>
      <div className='flex flex-col gap-4 justify-center text-center mx-5 pb-5'>
        <h1 className='md:text-6xl text-2xl'>Our Clients</h1>
        <p className='md:text-2xl text-sm'>Every relationship begins with trust—and is strengthened by performance.</p>
      </div>
      
      <div className='flex justify-center items-center m-8'>
        
        <button onClick={backArrow} 
        className='text-4xl mr-4'>&lt;</button>

          <div className='flex flex-col border-4 border-yellow-700 rounded-2xl justify-evenly items-center p-5 md:h-[40vh] md:w-[40vw]'>
            
            <b><p className='mt-5 md:text-3xl text-xl underline text-yellow-700' >{review[count].name}</p></b>

            <div className='flex flex-col justify-center items-center text-center'>
              <b><h1 className='p-4 text-center text-sm md:text-2xl'>{review[count].title}</h1></b>
              <p className='md:text-xl text-sm'>{review[count].description}</p>
            </div>

          </div>

          <button onClick={nextArrow} className=' text-4xl ml-4'>&gt;</button>
      </div>
    </section>
  )
}

export default Reviews