import { useState,useEffect } from 'react'
import React from 'react'
import './App.css'

function App() {
  const [username, setUsername] = useState("");
  const [data, setData] = useState(null);

  useEffect(() => {
    if (!username) return; 

    fetch(`https://api.github.com/users/${username}`)
      .then((res) => res.json())
      .then((info) => setData(info));
  }, [username]); // jab bhi username badle, tab chalega

  return (
    <>
      <h2>Github User Data</h2>
      <input
        type="text"
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Enter GitHub username"
      />

      <div>
        {data ? (
          <>
            <img src={data.avatar_url} alt="avatar" width="100" />
            <h3 >{data.name}</h3>
            <p>{data.bio}</p>
          </>
        ) : (
          <p>No data show yet</p>
        )}
      </div>
    </>
  );
}

export default App
