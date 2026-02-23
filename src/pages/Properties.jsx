import React from 'react'

function Properties() {

  const elevations = [
  {
    imgSrc: "frontE1.jpg",
    price: "Rs. 7,500,000",
    type: "Plots",
    status: "For Sale",
    areaUnit: "Marla",
    areaSize: "5",
  },
    {
      imgSrc: "frontE2.jpg",
      price: "Rs. 8,200,000",
      type: "Houses",
      status: "Sold",
      areaUnit: "Kanal",
      areaSize: "10",
    },
    {
      imgSrc: "frontE3.jpg",
      price: "Rs. 6,900,000",
      type: "Apartments",
      status: "For Rent",
      areaUnit: "Square Feet",
      areaSize: "1200",
    },
]


  return (
      <div className=''>
        <b><h1 className='md:text-3xl text-xl text-center'>Available Properties</h1></b>
        
      <section>
        <div className='flex'>
          {elevations.map((elevation,index)=>
            
            <div className='m-5 bg-white flex justify-center w-fit rounded-2xl flex-col hover:scale-105 border-4 border-yellow-700' key={index}>
              
              <div className="flex flex-row-reverse my-3">
                  <span className="bg-yellow-400 p-1">{elevation.status}</span> 
                </div>

              <div>
                <img className='' src={elevation.imgSrc}/>
                <div className="">
                  
                <div className="">
                  <span className="">Type:</span> {elevation.type}
                  <span className="">Area Unit:</span> {elevation.areaUnit}
                </div>
                <div className="detail-row">
                  <span className="detail-label">Area Size:</span> {elevation.areaSize}
                </div>
              </div>
            </div>
          </div>
          )}
        </div>
        <div className="flex items-center justify-center">
          <button className='bg-amber-700 text-white px-8 py-2 rounded' onClick={() =>{}}>See More</button>
        </div>
      </section>
    </div>

  )
}

export default Properties