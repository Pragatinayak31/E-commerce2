import React from 'react'
import { fetchMenData } from '../hook/MenHook';
import MenCard from './MenCard';

const MenPage = () => {

  let {data , ispending} = fetchMenData()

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
        data.map((elem) => <MenCard key={elem.id} elem={elem} />)
      ) : (
        <p>No Product Found...</p>
      )}
    </div>
  )
}

export default MenPage ;