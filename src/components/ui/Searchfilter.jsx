export const Searchfilter=({search,setsearch,filter,setfilter})=>{

    const handleinputchange=(event)=>{

        event.preventDefault();

        // this line of code toshow the serch data to set 

        setsearch(event.target.value);
    }

// this is select option desing of function
const handleselectchange=(event)=>{
    event.preventDefault();
    setfilter(event.target.value);
}


    return (
        <section className="searchfilster">
        <div className="searchfield">
        <input type="text" placeholder="search" value={search} onChange={handleinputchange} required/>

        </div>
        <div>
            <select className="selectsection" value={filter} onChange={handleselectchange} required>
                <option value="all">ALL</option>
                <option value="Africa">Africa</option>
                <option value="South America">South America</option>
                <option value="Asia">Asia</option>
                <option value="Europe">Europe</option>
                <option value="Noth America">North America</option>
                <option value="Australia">Australia</option>
                <option value="Antarctica">Antarctica</option>
                
            </select>
        </div>

        </section>

    )
}