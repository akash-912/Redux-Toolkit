import React from 'react'
import { useGetAllProductQuery } from '../app/service/apiData'


const AllProducts = () => {
    const {data,isError , isLoading} = useGetAllProductQuery();
    
    if(isLoading){
        return <h1>Loading...</h1>
    }
  return (
    <div>{data?.products.map((p)=>(
        <>
        <h1 key={p.id}>{p.title}</h1>
        <p>{p.description}</p>
        </>
    ))}</div>
  )
}

export default AllProducts