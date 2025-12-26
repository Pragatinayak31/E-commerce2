import React from 'react'
import { fetchShoesData } from '../hook/ShoesHook';
import ShoesCard from './ShoesCard';


const ShoesPage = () => {

  let {data , ispending} = fetchShoesData()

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
        data.map((elem) => <ShoesCard key={elem.id} elem={elem} />)
      ) : (
        <p>No Product Found...</p>
      )}
    </div>
  )
}

export default ShoesPage ;