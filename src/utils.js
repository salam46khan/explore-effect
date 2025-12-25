export const createConnection = (serverUrl, roomId) => {
    return{
        connect: ()=> {
            console.log(`connect ${serverUrl} from ${roomId}`); 
        },
        disconnect: () => {
            console.log(`disconnect ${serverUrl} from ${roomId}`); 
        }
    }
}