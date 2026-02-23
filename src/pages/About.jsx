import React from 'react'

function About() {
  return (
    <section className='my-10 md:px-20'>
        <h1 className='text-center md:text-5xl text-2xl my-10'>Who are We</h1>
        <div className='flex justify-evenly h-[30vh]'>
            <div className='flex flex-col justify-center gap-5 md:mx-20'>
              <span className='md:text-xl text-sm mx-5'>We are a distinguished real estate firm dedicated to delivering exceptional property experiences.
              With a refined understanding of the market and a commitment to excellence, we assist discerning clients in acquiring, selling, and investing in premium real estate with confidence and ease.</span>
            </div>
        
            <div className='flex justify-center items-center mx-5'>
              <img src="business.jpg" alt="image" 
              className='md:h-[30vh] md:w-screen h-[20vh] w-[250vw] rounded-2xl hover:scale-105'/>
            </div>
      </div>

      <h1 className='text-center md:text-5xl text-2xl my-10'>Why We Do Real Estate</h1>
        <div className='flex justify-evenly h-[30vh] my-20'>
            <div className='flex flex-col justify-center gap-5 md:mx-20'>
              <span className='md:text-xl text-sm mx-5'>We specialize in connecting clients with exclusive residential, commercial,and investment properties. Our approach is discreet, strategic, and tailored—ensuring every transaction reflects precision,value, and long-term vision.
          <br/>
          <br/>
          From initial consultation to final execution, we manage every detail with professionalism and care.</span>
            </div>
        
            <div className='flex justify-center items-center mx-5'>
              <img src="ConstructionSites.jpg" alt="image" 
              className='md:h-[30vh] md:w-screen h-[20vh] w-[250vw] rounded-2xl hover:scale-105'/>
            </div>
      </div>

{/* 
      <div className='flex justify-between m-30'>
        <div className='flex flex-col'>
        <b><h1 className='text-center m-10 md:text-5xl text-2xl mt-20'>Why We Do Real Estate</h1></b>

        <div className='flex justify-center '>
          <span className=' text-2xl  py-10 w-[40vw] rounded-2xl'>We specialize in connecting clients with exclusive residential, commercial,and investment properties. Our approach is discreet, strategic, and tailored—ensuring every transaction reflects precision,value, and long-term vision.
          <br/>
          <br/>
          From initial consultation to final execution, we manage every detail with professionalism and care.</span>
          </div>

          <span className='text-center flex justify-center text-2xl'></span>
        </div>

        <img src='ConstructionSites.jpg' alt='image'
        className='object-fit rounded-2xl w-[30vw] '
        />
      </div> */}

    </section>
  )
}

export default About