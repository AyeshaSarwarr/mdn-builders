import React from 'react'

function Contact() {

  const socialIcons = ["fb.png","insta.png","twitter.png"]

  const onSubmit = () => {}

  return (
    <section className='flex justify-between flex-col md:flex-row m-10 gap-5'>

      <div className='border-3 border-yellow-700 p-10 rounded-xl w-[75vw]  md:hover:scale-105 md:h-[70vh]'>
          
          <h2 className='text-center md:text-4xl text-xl m-5'>Send us a Message</h2>

          <div className='flex flex-col gap-5 my-20 justify-between'>

          <div>
            <label htmlFor="name" className='md:text-xl text-sm'>Enter your name: </label>
            <input type="text" placeholder='' className='border-2 rounded py-1 px-1'/>
          </div>

          <div>
            <label htmlFor="requirements" className='md:text-xl text-sm'>Enter Your message: </label>
            <input type="text" name="" id="" 
            className='border-2 rounded py-1 px-1'
            />
          </div>

          
          <button onClick={onSubmit} className='bg-yellow-700 text-white  rounded-xl md:mt-5 px-8 py-2 hover:bg-amber-600 mou'> Submit </button>
          </div>

      </div>

      <div className='border-3 border-yellow-700 p-10 rounded-xl w-[75vw] h-[60vh] md:h-[70vh] md:hover:scale-105 '>

          <h2 className='text-center md:text-4xl text-xl m-5'>Contact details</h2>

          <div className='flex flex-col gap-3 justify-center items-center'>
            <p>Phone: 03000000000</p>
            <p>Tel: 042 36300000</p>
            <p>Email: builders@mdn.com</p>
            <p>Address:  Lahore, Pakistan</p>
          </div>

          <hr className='m-5'/>

          <h2 className='text-center md:text-4xl text-xl m-5'>Social Media</h2>

          <div className='flex gap-4 justify-center items-center m-10'>
              {socialIcons.map((icon)=>
              <img src={icon} alt="" 
              className='rounded-4xl md:w-[4vw] w-[8vw] hover:scale-105'
              />
              )}
            </div>
      </div>
      
    </section>
  )
}

export default Contact