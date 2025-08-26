import React, { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router-dom';

function Github() {
    const data = useLoaderData(); // This will fetch the data using the loader function defined in the route

//    / const [data, setData] = useState([]);
    // useEffect(() => {
        
        // fetch('https://api.github.com/users/anujky576')
            // .then(response => response.json())
            // .then(data => {
                // console.log(data);
                // setData(data); 
                // Store the fetched data in state
                // You can set the state here to display followers if needed
            // })
    // }, [])
  // This effect can be used to fetch data from the GitHub API if needed

  return (
    <div className='text-center bg-gray-600 m-4 text-white p-4 rounded-lg shadow-md text-3xl'>
      Github Followers: {data.followers}
      <img src={data.avatar_url} alt="Git picture" width={300} />
    </div>
  )
}

export default Github

export const githubInfoLoader = async () => {
    const response = await fetch('https://api.github.com/users/anujky576');
    return response.json();
}
