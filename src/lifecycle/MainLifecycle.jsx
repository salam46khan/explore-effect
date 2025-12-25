import React, { useState } from 'react';
import Life from './Life';

const MainLifecycle = () => {
    const [show, setShow] = useState(true);
    const [room , setRoom] = useState("music")
    // console.log(room, "--");
    const handleChange = (e) => {
        // console.log(e.target.value);
        setRoom(e.target.value)
    }
    
    return (
        <div>
            <button onClick={()=> setShow(s=> !s)}>{show ? "Hidden": "Show"}</button>
            <form>
                <select value={room} onChange={handleChange}>
                    <option value="music">Music</option>
                    <option value="movie">Movie</option>
                    <option value="drama">Drama</option>
                </select>
            </form>
            {
                show && <Life roomId={room}/>
            }
        </div>
    );
};

export default MainLifecycle;