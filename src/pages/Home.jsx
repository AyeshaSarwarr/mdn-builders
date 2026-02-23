import HeroSection from "../components/HeroSection"
import OurOffer from "../components/OurOffer"
import Vision from "../components/Vision"
import Reviews from "../components/Reviews"
import Properties from "./Properties"

function Home() {


  return (
    <div className="h-fit">
      <HeroSection/>
      <section>
        <h2 className="md:text-2xl text-center m-10 text-yellow-950 p-4 tracking-normal md:tracking-widest">
          We are a trusted real estate company committed to helping people buy, sell, and invest in property with confidence. Our goal is to make real estate simple, transparent, and stress-free—whether you’re purchasing your first home, selling a property, or expanding your investment portfolio.
        </h2>
      </section>
      <OurOffer/>
      <Vision/>
      <Reviews/>
    </div>
  )
}

export default Home