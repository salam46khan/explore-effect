import React, { useEffect } from 'react';
import { createConnection } from '../utils';

const Life = ({roomId}) => {
    const url = window.location.href
    useEffect(()=>{
        const connection = createConnection(url, roomId);
        connection.connect()

        return ()=> {
            connection.disconnect()
        }
    },[roomId, url])
    return (
        <div>
            <h1>Welcome to the {roomId} room!</h1>;
        </div>
    );
};

export default Life;