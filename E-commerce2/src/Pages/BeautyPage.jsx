import React from 'react'
import MenCard from './MenCard';
import { fetchBeautyData } from '../hook/BeautyHook';
import BeautyCard from './BeautyCard';

const MenPage = () => {

  let {data , ispending} = fetchBeautyData()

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
        data.map((elem) => <BeautyCard key={elem.id} elem={elem} />)
      ) : (
        <p>No Product Found...</p>
      )}
    </div>
  )
}

export default MenPage ;