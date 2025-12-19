import React, { useEffect, useState } from 'react'

function Clock() {
    const [time,setTime] = useState( new Date().toLocaleTimeString() )

    useEffect(()=>{
        let id = setInterval(()=>{
            setTime(new Date().toLocaleTimeString())
        },1000)
        return ()=>clearInterval(id)
    },[])
  return (
    <div className='font-bold m-5 flex justify-end'>
      <h1>Clock: {time}</h1>
    </div>
  )
}

export default Clock
