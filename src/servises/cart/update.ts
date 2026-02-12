'use server'
import { getaccesstoken } from "@/schema/access-token"
import { decode } from "next-auth/jwt"
import { cookies } from "next/headers"
import { json } from "zod"


export async function updatecartitem({productId , count }:{productId:string , count : number}){
   const token = await getaccesstoken()
    


if(!token){
    throw new Error('unauthorized.............')
}


    const response= await fetch(`${process.env.API}/cart/${productId}` , {
        
        method:'PUT',

        headers:{
            token:token,
            'content-type':'application/json'
        },
        body:JSON.stringify({
            count
        })
        
    

        
    })
    const payload = await response.json()
    return payload

}