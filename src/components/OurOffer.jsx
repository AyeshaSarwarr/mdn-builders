import React from 'react'

function OurOffer() {

    const offers = [
        {
            image: "guidance.jpg",
            title: "Expert Guidance",
            description: "Professional advice based on real market insights"
        },
        {
            image: "Properties.jpg",
            title: "Verified Properties",
            description: "Carefully selected and trusted listings"
        },
        {
            image: "support.png",
            title: "End-to-End Support",
            description: "From property search to final paperwork"
        },
        {
            image: "PersonalizedService.jpg",
            title: "Personalized Service",
            description: "Solutions tailored to your needs and budget"
        },
    ]

  return (
    <section className='flex flex-col gap-5'>
        <b><h1 className='md:text-5xl text-2xl text-center '>What We Provide</h1></b>
        <div className='flex gap-3 flex-wrap justify-center m-10'>
            {offers.map((offer, index)=>
                <div className='flex flex-col gap-3 justify-center border-3 rounded-2xl px-5 h-[30vh] w-[70vw] md:w-[20vw] text-black border-yellow-700 hover:scale-105' key={index}>
                    
                    <div className='flex justify-center items-center'>
                        <img src={offer.image} className='w-[20vw] rounded-xl md:w-[8vw]' alt='offer images'/>
                    </div>
                    <b><h2 className='text-center md:text-2xl'>{offer.title}</h2></b>
                    <p>{offer.description}</p>

                </div>
            )}
        </div>
    </section>
  )
}

export default OurOffer