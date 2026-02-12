'use server'
import { getaccesstoken } from "@/schema/access-token"
import { shipping } from "@/types/cart-response"



export async function paycashorder(cartId :string , shippingAddress : shipping){
   const token = await getaccesstoken()
    


if(!token){
    throw new Error('unauthorized.............')
}


    const response= await fetch(`${process.env.API}/orders/${cartId}` , {
      
        method:'POST',

        headers:{
            token:token,
            'content-type':'application/json'
        },
        body:JSON.stringify({
            shippingAddress
        })

    

        
    })
    const payload = await response.json()
    return payload

}