import './App.css'
import Navbar from './Components/Navbar'
import Blogs from './Components/Blogs'
import Sidebar from './Components/Sidebar'
import '@fortawesome/fontawesome-free/css/all.min.css';
import { useState } from 'react';

function App() {

  const [Bblogs, setBblogs] = useState([]);
  const [BblogsTime, setBblogsTime] = useState(0);
  function BblogsHandle(blog, time) {
    setBblogs([...Bblogs, blog])
    setBblogsTime(BblogsTime+time);
  }

  return (
    <main className=' max-w-[1280px] mx-auto p-5 '>
      <Navbar></Navbar>
      <hr />

      <div className=' flex gap-5 my-15 '>
        <Blogs BblogsHandle={BblogsHandle} ></Blogs>
        <Sidebar Bblogs={Bblogs} BblogsTime={BblogsTime}></Sidebar>
      </div>


    </main>
  )
}

export default App
