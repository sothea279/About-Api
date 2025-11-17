
"use strict"

const basedUrl ="https://api.escuelajs.co/api/v1/"
export async function getData (endPoint){
const response = await fetch(basedUrl + endPoint);
    const data = await response.json();
    console.log(data);
    return data;
    
}



