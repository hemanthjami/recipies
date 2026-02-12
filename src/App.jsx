import { useEffect, useState } from "react"

function App(){
  const [data,setData] = useState([])
  useEffect(()=>{
    fetch('https://dummyjson.com/recipes')
      .then((res)=>res.json())
      .then((ans)=>setData(ans.recipes))
      .catch((err)=>console.log(err))
  },[])

  return(
    <>
    <header className='bg-neutral-900 text-white text-5xl my-3 mx-auto py-5 text-center'>
      Basic Api
    </header>
    <main className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 my-5 mx-auto '>
      {
        data.map((e,i)=>(
          <div key={i} className='p-30 flex flex-col justify-betweenrounde rounded-2xl shadow shadow-amber-200 my-10 mx-20' >
            <img src={e.image} alt={e.name} />
            <h2>{e.name}</h2>
            <p>Price: ${e.reviewCount}</p>
          </div>
          )
        )
      }

    </main>
    <footer className='bg-gray-700 text-white text-3xl py-3 text-center'>The page was developed by the XYZ</footer>
    </>
  )

}
export default App