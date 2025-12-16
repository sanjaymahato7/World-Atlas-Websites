import countryFact from "../api/countryapi.json"

export const About=()=>{

    return (
       
        <div className="aboutsection">
        <section className="ch absec ">
            <h1 className="ah">
                Here are the Interestion facts <br />we're proud of 
            </h1>
            <div className=" abgrid  gridabout">
            {
                countryFact.map((curelm)=>{
                    const{id,population,countryName,interestingFact,capital}=curelm;

                    return(
                        <div className="abcard" key={id}>
                    <h1><span>{countryName}</span></h1>
                    <p> capital :<span>{capital}</span></p>
                    <p> population : <span>{population}</span></p>
                    <p> interestingFact :<span>{interestingFact}</span></p>

                </div>
                    )

                })}
                
            </div>
        </section>
        </div>
     

    )
    
}