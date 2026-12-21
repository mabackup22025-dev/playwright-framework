import fs from 'fs'

export function logger(message){

    // file system
    
   fs.mkdirSync('logs', {recursive: true}); 
    const time = new Date().toLocaleString();
    const  msg = `${time} - ${message}`;
    console.log(msg)
    fs.appendFileSync('logs/execution.log' , msg + '\n'); 
}

