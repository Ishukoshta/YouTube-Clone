import React, { useState } from 'react'
import Sidebar from '../../Components/Sidebar/Sidebar'
import Feed from '../../Components/Feed/Feed'
import './Home.css'
const Home = ({toggle}) => {
  const [category, setCategory] = useState(0); 
  return (
    <>
    <Sidebar toggle = {toggle} category={category} setCategory={setCategory} />
    <div className={`container ${toggle?"":"large-container"}`}>
      <Feed category={category} />
    </div>
    </>
  )
}

export default Home