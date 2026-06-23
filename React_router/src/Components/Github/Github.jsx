// import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";
// import { data } from "react-router-dom";


export default function Github (){
      const data =useLoaderData()
    // const[data,setData] =useState(0)

    // useEffect(()=>{
    //   fetch ('https://api.github.com/users/jaweria14')
    //   .then(response => response.json())
    //   .then(data => {
    //     setData(data)

    //   })
    // } ,[])
   
    
    return (
        <div>
        <div className="text-center m-4 bg-gray-600  text-white p-4 text-3xl">Github Follower :{data.followers}</div>
        <img src={data.avatar_url} alt="Git pic'" width={300}/>
        </div>
 )
    
}

 export const GithubInfoLoader = async()=>{
        const response = await fetch('https://api.github.com/users/jaweria14')
        return response.json()
       
    }
    