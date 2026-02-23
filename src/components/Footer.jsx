import { Link } from 'react-router-dom'

function Footer() {

  const socialIcons = ["fb.png","insta.png","twitter.png"]

  return (
    <section className='w-full h-full'>
      <footer className='bg-yellow-700 text-white p-10 mt-10 '>
          <div className='flex flex-col justify-between gap-4'>
            <b><p>We believe real estate is a legacy</p></b>
            <span><Link to="/services" className='underline underline-offset-4'>Services</Link></span>
            <span><Link to="/about" className='underline underline-offset-4'>About us</Link></span>
            
            <div className='flex gap-4 md:gap-6'>
              {socialIcons.map((icon,index)=>
              <img src={icon} alt="" 
              className='rounded-4xl h-[5vh] hover:scale-105'
              key={index}
              />
              )}
            </div>
            <hr/>
          </div>
          <span className='flex justify-center '>@2026</span>
      </footer>
    </section>
  )
}

export default Footer