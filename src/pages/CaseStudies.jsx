import caseStudies from "./Cases"
function CaseStudies() {

  return (
    <section className="md:m-20 m-10">
        {caseStudies.map((study,index)=> 
        <div>
          <b><h1 className="md:text-3xl text-xl text-center m-4">Case Study no. {index+1}</h1></b>
        
          <div className="flex md:flex-row flex-col-reverse justify-between gap-4" key={index}>
            <div className="flex flex-col justify-center items-center md:m-25">
              
              <i><h2 className="m-2">{study.Title}</h2></i>
              <p><b>Clients Objective:</b> {study.Objective}</p>

              <br/>

              <p><b>Our Approach: </b>{study.Approach}</p>

              <br/>

              <p><b>Outcome: </b>{study.Outcome}</p>
            </div>

            <div className="flex justify-center items-center">
              <img src={study.image} alt="case-image" 
              className="md:w-[80vw] md:h-[50vh] object-fit rounded-4xl w-[60vw] h-[30vh] m-3"/>
            </div>
          </div>
        </div>)}
    </section>
  )
}
 
export default CaseStudies