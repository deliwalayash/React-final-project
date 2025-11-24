import React, { useEffect, useState } from 'react'
import { getData}  from '../Api/Moviedata'
import { WatchURL } from '../Api/URL'

export const Home = () => {

  const[moviedata,setmoviedata]=useState([])

const getalldata=async()=>{

     const res= await getData()

     if(res.status===200){
   console.log(res.data.results)
     setmoviedata(res.data.results)
    }
  
   }
  useEffect(()=>{

getalldata()

  },[])

  return (
    <div className="container bg-dark min-vh-100 text-white py-4">

      <h2 className="ms-3 mb-4">Trending Movies</h2>

     <div className="row g-3">
  {
    moviedata.map((item, index) => (


       <div className="col-12 col-sm-6 col-md-4 col-lg-3 " key={index}>
       <a href={WatchURL[index]} className='text-decoration-none' target='_blank'>
         <div className="card bg-dark text-white border-0 h-100 shadow-sm">
          <img 
            src={`https://image.tmdb.org/t/p/w500${item.poster_path}`} 
            className="card-img-top img-fluid"
            style={{ borderRadius: "5px" }}
          />
          <div className="card-body p-2 d-flex flex-column">
            <h6 className="card-title mb-2 text-truncate text-center" style={{ fontSize: "0.9rem" }}>
              {item.title}
            </h6>
            <a href={WatchURL[index]} className='btn btn-danger text-decoration-none' target='_blank'>Watch Now</a>
           
          </div>
        </div>
       </a>
      </div>

 


    
    ))
  }
</div>

    </div>
  )
}
