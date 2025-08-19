import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className=" items-center justify-center min-h-screen bg-black text-white">
    <div className='flex justify-between p-10 items-center bg-black fixed w-full mt-0'> 
      <h1>Hey,<span className='font-bold'>Bishesh Maharjan</span>
      </h1>
      <div className='bg-white w-10 h-10 rounded-full'></div>
    </div>

    <div className='p-20'>
      <input type="text" className='bg-white rounded-3xl flex items-center justify-between p-5 w-full text-black m-15'/>
    </div>
   


    <div className='flex items-center justify-between  bg-gray-200 text-black rounded-3xl mt-10 p-5 mt-10'>
      <div><h1 className='font-bold'>Today's Tasks</h1></div>
      <div>
        <button onClick={() => setCount((count) => count + 1)} className='bg-black text-amber-50 w-40 h-10 rounded-full'>
          Task {count}
        </button>
      </div>
    </div>

    <div className='flex items-center justify-between  bg-gray-200 text-black rounded-3xl mt-10 p-5'>
      <div><h1  className='font-bold'>Workout Today</h1>
      <span className='font-sm'>8.:00 AM - 8:30  AM</span></div>
      <div>
       <input type="checkbox" className='w-10 h-10'></input>
      </div>
    </div>

      <div className='flex items-center justify-between  bg-gray-200 text-black rounded-3xl mt-10 p-5'>
      <div><h1  className='font-bold'>Learn</h1>
      <span className='font-sm'>10.:00 AM - 10:30  AM</span></div>
      <div>
       <input type="checkbox" className='w-10 h-10'></input>
      </div>
    </div>

      <div className='flex items-center justify-between  bg-gray-200 text-black rounded-3xl mt-10 p-5'>
      <dpv><h1  className='font-bold'>Office</h1>
      <span className='font-sm'>11.:00 AM - 5:30  PM</span></dpv>
      <div>
       <input type="checkbox" className='w-10 h-10'></input>
      </div>
    </div>

      <div className='flex items-center justify-between  bg-gray-200 text-black rounded-3xl mt-10 p-5'>
      <div><h1  className='font-bold'>Gym</h1>
      <span className='font-sm'>7:00 PM - 8:30 PM</span></div>
      <div>
       <input type="checkbox" className='w-10 h-10'></input>
      </div>
    </div>

      <div className='flex items-center justify-center text-center bg-gray-200 text-black rounded-3xl mt-10 p-5'>
<button onClick={() => alert("Do you want to add more task")} className='bg-black text-amber-50 w-40 h-10 rounded-full hover:bg-amber-50 hover:text-black hover:border-1' >Add More</button>
      
    </div>
    </div>


      
    </>
  )
}

export default App
