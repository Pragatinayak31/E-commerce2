import React from 'react'
import { fetchBagsData } from '../hook/BagsHook';
import BagsCard from './BagsCard';


const BagsPage = () => {

  let {data , ispending} = fetchBagsData()

  console.log(data);

  if (ispending) {
    return (
      <div className="flex justify-center items-center min-h-screen text-gray-600 text-lg">
        Loading product details...
      </div>
    );
  }
  
  return (
     <div>
      {data && data.length > 0 ? (
        data.map((elem) => <BagsCard key={elem.id} elem={elem} />)
      ) : (
        <p>No Product Found...</p>
      )}
    </div>
  )
} 

export default BagsPage ;