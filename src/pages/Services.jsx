import React from 'react'

function Services() {
const services = [
  "Curated residential and luxury property sales",
  "Commercial and investment real estate solutions",
  "Strategic property advisory and valuation",
  "Market intelligence and opportunity analysis",
  "Seamless transaction and documentation management"
]

  return (
    <section className='m-10 text-center '>
      <div>
        <h1 className='m-8 md:text-6xl text-3xl'>Our Services</h1>
        <p className='md:text-2xl py-5 my-5 text-xl'>Our purpose is to guide clients toward properties that not only meet their needs but elevate their lives.</p>
      </div>

      <div className='flex flex-wrap gap-4 items-center justify-center'> 
        {services.map((service, index)=>

          <div className='border-3 border-yellow-700 rounded-2xl text-center flex items-center justify-center hover:scale-105 md:py-4 w-[35vw] md:w-[20vw] md:h-[20vh] h-[15vh]' key={index}>
            
            <h2 className='md:text-xl text-sm md:m-5 px-5 py-5'>{service}</h2>

          </div>

        )}
      </div>
    </section>
  )
}

export default Services