import React, { useState } from 'react'
import { useSearchParams } from 'react-router-dom';

const Home = () => {
    const[title,setTitle] = useState(" ");
    const[value,setValue] = useState(" ");

    const[searchParams,setSearchParams] = useSearchParams();
    const pasteId = searchParams.get("id");
  return (
    <div>
        <input type='text' placeholder='enter title' value={title} onChange={(e)=>setTitle(e.target.value)}/>
        <button>{
            pasteId ? "UpdatePaste":"CreatePaste"
            }</button>
    
    <textarea
    className='rounded 2xl mt-4 min-w-[500px] p-4 '

    value={value}
    placeholder='enter content'
    onChange={(e)=>setValue(e.target.value)}
    rows={20}
    />
    </div>
  )
}

export default Home