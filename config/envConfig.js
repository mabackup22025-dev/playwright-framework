import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';


const environment = process.env.ENV || 'qa';


dotenv.config({ 
    path: `.env.${environment}`
});

export const config = {
    baseUrl: process.env.BASE_URL,
    username: process.env.USER_NAME,
    password: process.env.PASSWORD
};