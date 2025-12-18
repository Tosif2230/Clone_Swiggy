import React from 'react'

function Search({restArr , setAllRestaurentArr}) {
    function heandleSearch(searchedText){
       setAllRestaurentArr( restArr.filter((restaurent)=>restaurent.info.name.toLowerCase().includes(searchedText)) )
    }
  return (
    <div> 
      <input className='m-2 border rounded text-center mx-5 p-1'  type="text" placeholder='Search' onChange={(e)=>{heandleSearch(e.target.value.toLowerCase())}} />
    </div>
  )
}

export default Search
