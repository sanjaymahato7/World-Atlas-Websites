
export const Contact=()=>{

// make the funtion to submit button click than show data on console 
const handleFormSubmit=(formData)=>{
    // formdata.entries() bydefault milta hain jo return karta  hai
    // like return an iterator of key value pairs from the form data
// that is not a object form that is iterate form of like array of data not go to server
console.log(formData.entries());
//  object.fromEntries(fromData.entries()) thet is used to convert the plain javascript object 

const forminputdata=Object.fromEntries(formData.entries());
console.log(forminputdata);

}


    return (
        <div className="contactmain">
        <div className="ch ccontainer contgrid">
        <form action={handleFormSubmit}>
            <div className="chead">
                <h1>Contact Form </h1>
            </div>
            <div className="cinput">
                <input type="text" name="first name" placeholder="fullname"/><br />
                <input type="text" name="email" placeholder="Email"/><br />
                <textarea name="textarea" id="ctextarea" rows={10} cols={20}>Enter your problem</textarea> <br />
                <button>Submit</button>
            </div>
             </form>
        </div>
       

        </div>
    )
   
}