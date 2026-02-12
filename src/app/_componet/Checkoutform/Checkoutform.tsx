// 'use client'
// import React, { useState } from 'react'
// import { useForm } from "react-hook-form"
// import toast from 'react-hot-toast'

// import { Button } from "@/components/ui/button"
// import {
//   Card,
//   CardContent,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card"
// import {
//   Field,
//   FieldError,
//   FieldLabel,
// } from "@/components/ui/field"
// import { Input } from "@/components/ui/input"

// import { Phone, MapPin, FileText } from 'lucide-react'
// import bgImage from '../../assets/images/light-patten.svg'

// import { paycashorder } from '@/servises/cart/pay-cash'
// import { shipping } from '@/types/cart-response'

// /* ================= Types ================= */
// type AddressFormValues = {
//   details: string
//   phone: string
//   city: string
// }

// export default function Checkoutform() {
//   const [load, setLoad] = useState(false)

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm<AddressFormValues>({
//     defaultValues: {
//       details: '',
//       phone: '',
//       city: '',
//     },
//     mode: 'onBlur',
//   })

//   async function paycash(cartId: string, shippingAddress: shipping) {
//     return await paycashorder(cartId, shippingAddress)
//   }

//   async function submitForm(values: AddressFormValues) {
//     try {
//       setLoad(true)

//       console.log(values)
//       /*
//       {
//         details: "details",
//         phone: "01010800921",
//         city: "Cairo"
//       }
//       */

//       // مثال
//       // await paycash(cartId, values)

//       toast.success('Address saved successfully')
//     } catch (error) {
//       toast.error('Something went wrong')
//     } finally {
//       setLoad(false)
//     }
//   }

//   return (
//     <div
//       className="min-h-screen flex items-center justify-center px-4 py-10 bg-cover bg-center"
//       style={{ backgroundImage: `url(${bgImage.src})` }}
//     >
//       <Card className="w-full max-w-lg shadow-xl rounded-2xl border border-gray-100 bg-white/90 backdrop-blur-md">
//         <CardHeader className="bg-green-50 rounded-t-2xl text-center">
//           <CardTitle className="text-3xl font-bold text-green-700">
//             Address Details
//           </CardTitle>
//         </CardHeader>

//         <CardContent className="p-6">
//           <form
//             onSubmit={handleSubmit(submitForm)}
//             className="space-y-5"
//           >

//             {/* Details */}
//             <Field data-invalid={!!errors.details}>
//               <FieldLabel className="flex items-center gap-2">
//                 <FileText className="w-5 h-5 text-gray-400" />
//                 Details
//               </FieldLabel>
//               <Input
//                 {...register('details', {
//                   required: 'Details is required',
//                   minLength: {
//                     value: 5,
//                     message: 'Minimum 5 characters',
//                   },
//                 })}
//               />
//               {errors.details && (
//                 <FieldError errors={[errors.details]} />
//               )}
//             </Field>

//             {/* Phone */}
//             <Field data-invalid={!!errors.phone}>
//               <FieldLabel className="flex items-center gap-2">
//                 <Phone className="w-5 h-5 text-gray-400" />
//                 Phone
//               </FieldLabel>
//               <Input
//                 {...register('phone', {
//                   required: 'Phone is required',
//                   minLength: {
//                     value: 10,
//                     message: 'Invalid phone number',
//                   },
//                 })}
//               />
//               {errors.phone && (
//                 <FieldError errors={[errors.phone]} />
//               )}
//             </Field>

//             {/* City */}
//             <Field data-invalid={!!errors.city}>
//               <FieldLabel className="flex items-center gap-2">
//                 <MapPin className="w-5 h-5 text-gray-400" />
//                 City
//               </FieldLabel>
//               <Input
//                 {...register('city', {
//                   required: 'City is required',
//                   minLength: {
//                     value: 2,
//                     message: 'City name is too short',
//                   },
//                 })}
//               />
//               {errors.city && (
//                 <FieldError errors={[errors.city]} />
//               )}
//             </Field>

//             <Button
//               disabled={load}
//               type="submit"
//               className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-xl"
//             >
//               {load ? 'Loading...' : 'Confirm Order'}
//             </Button>

//           </form>
//         </CardContent>
//       </Card>
//     </div>
//   )
// }
// 'use client'
// import React, { useState } from 'react'
// import { useForm } from "react-hook-form"
// import toast from 'react-hot-toast'

// import { Button } from "@/components/ui/button"
// import {
//   Card,
//   CardContent,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card"
// import {
//   Field,
//   FieldError,
//   FieldLabel,
// } from "@/components/ui/field"
// import { Input } from "@/components/ui/input"

// import { Phone, MapPin, FileText } from 'lucide-react'

// import { paycashorder } from '@/servises/cart/pay-cash'
// import { shipping } from '@/types/cart-response'

// /* ================= Types ================= */
// type AddressFormValues = {
//   details: string
//   phone: string
//   city: string
// }

// type Props = {
//   cartId: string
// }

// export default function Checkoutform({ cartId }: Props) {
//   const [load, setLoad] = useState(false)

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm<AddressFormValues>({
//     defaultValues: {
//       details: '',
//       phone: '',
//       city: '',
//     },
//     mode: 'onBlur',
//   })

//   async function submitForm(values: AddressFormValues) {
//     try {
//       setLoad(true)

//       const shippingAddress: shipping = {
//         details: values.details,
//         phone: values.phone,
//         city: values.city,
//       }

//       await paycashorder(cartId, shippingAddress)

//       toast.success('Order placed successfully')
//     } catch (error) {
//       toast.error('Something went wrong')
//     } finally {
//       setLoad(false)
//     }
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center px-4 py-10">
//       <Card className="w-full max-w-lg shadow-xl rounded-2xl border border-gray-100 bg-white">
//         <CardHeader className="bg-green-50 rounded-t-2xl text-center">
//           <CardTitle className="text-3xl font-bold text-green-700">
//             Address Details
//           </CardTitle>
//         </CardHeader>

//         <CardContent className="p-6">
//           <form
//             onSubmit={handleSubmit(submitForm)}
//             className="space-y-5"
//           >

//             {/* Details */}
//             <Field data-invalid={!!errors.details}>
//               <FieldLabel className="flex items-center gap-2">
//                 <FileText className="w-5 h-5 text-gray-400" />
//                 Details
//               </FieldLabel>
//               <Input
//                 {...register('details', {
//                   required: 'Details is required',
//                   minLength: {
//                     value: 5,
//                     message: 'Minimum 5 characters',
//                   },
//                 })}
//               />
//               {errors.details && <FieldError errors={[errors.details]} />}
//             </Field>

//             {/* Phone */}
//             <Field data-invalid={!!errors.phone}>
//               <FieldLabel className="flex items-center gap-2">
//                 <Phone className="w-5 h-5 text-gray-400" />
//                 Phone
//               </FieldLabel>
//               <Input
//                 {...register('phone', {
//                   required: 'Phone is required',
//                   minLength: {
//                     value: 10,
//                     message: 'Invalid phone number',
//                   },
//                 })}
//               />
//               {errors.phone && <FieldError errors={[errors.phone]} />}
//             </Field>

//             {/* City */}
//             <Field data-invalid={!!errors.city}>
//               <FieldLabel className="flex items-center gap-2">
//                 <MapPin className="w-5 h-5 text-gray-400" />
//                 City
//               </FieldLabel>
//               <Input
//                 {...register('city', {
//                   required: 'City is required',
//                   minLength: {
//                     value: 2,
//                     message: 'City name is too short',
//                   },
//                 })}
//               />
//               {errors.city && <FieldError errors={[errors.city]} />}
//             </Field>

//             <Button
//               disabled={load}
//               type="submit"
//               className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-xl"
//             >
//               {load ? 'Loading...' : 'Confirm Order'}
//             </Button>

//           </form>
//         </CardContent>
//       </Card>
//     </div>
//   )
// }
// 'use client'
// import React, { useState } from 'react'
// import { useForm } from "react-hook-form"
// import toast from 'react-hot-toast'

// import { Button } from "@/components/ui/button"
// import {
//   Card,
//   CardContent,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card"
// import {
//   Field,
//   FieldLabel,
// } from "@/components/ui/field"
// import { Input } from "@/components/ui/input"

// import { Phone, MapPin, FileText } from 'lucide-react'
// import { paycashorder } from '@/servises/cart/pay-cash'
// import { shipping } from '@/types/cart-response'

/* ================= Types ================= */
// type AddressFormValues = {
//   details: string
//   phone: string
//   city: string
// }

// type Props = {
//   cartId: string
// }
// الاصل
// export default function Checkoutform({ cartId }:{cartId  : string}) {
//   const [load, setLoad] = useState(false)
// async function paycash(cartId: string, shippingAddress: shipping) {
//     const response = await paycashorder(cartId, shippingAddress)
//     console.log(response)
//     if(response.status == 'success'){
//         toast.success('order will delived soon ..')
//         window.location.href='/'

//     }else{
//         toast.error('error..')

//     }
//   }
//   const form = useForm({
//     defaultValues: {
//       details: '',
//       phone: '',
//       city: '',
//     },
//   })

//   async function submitForm(values: shipping) {
    
//     const shippingAddress = {
//         ...values
//     }
//     paycash(cartId , shippingAddress )
    
//     //   setLoad(true)


      
//     //   setLoad(false)
   
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center px-4 py-10">
//       <Card className="w-full max-w-lg shadow-xl rounded-2xl border border-gray-100 bg-white">
//         <CardHeader className="bg-green-50 rounded-t-2xl text-center">
//           <CardTitle className="text-3xl font-bold text-green-700">
//             Address Details
//           </CardTitle>
//         </CardHeader>

//         <CardContent className="p-6">
//           <form
//             onSubmit={handleSubmit(submitForm)}
//             className="space-y-5"
//           >

//             <Field>
//               <FieldLabel className="flex items-center gap-2">
//                 <FileText className="w-5 h-5 text-gray-400" />
//                 Details
//               </FieldLabel>
//               <Input {...register('details')} />
//             </Field>

//             <Field>
//               <FieldLabel className="flex items-center gap-2">
//                 <Phone className="w-5 h-5 text-gray-400" />
//                 Phone
//               </FieldLabel>
//               <Input {...register('phone')} />
//             </Field>

//             <Field>
//               <FieldLabel className="flex items-center gap-2">
//                 <MapPin className="w-5 h-5 text-gray-400" />
//                 City
//               </FieldLabel>
//               <Input {...register('city')} />
//             </Field>

//             <Button
//               disabled={load}
//               type="submit"
//               className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-xl"
//             >
//               {load ? 'Loading...' : 'Confirm Order'}
//             </Button>

//           </form>
//         </CardContent>
//       </Card>
//     </div>
//   )
// }
// "use client"

// import * as React from "react"
// import { Controller, useForm } from "react-hook-form"
// import { toast } from "sonner"

// import { Button } from "@/components/ui/button"
// import {
//   Card,
//   CardContent,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card"
// import {
//   Field,
//   FieldError,
//   FieldGroup,
//   FieldLabel,
// } from "@/components/ui/field"
// import { Input } from "@/components/ui/input"

// import { Phone, MapPin, FileText } from "lucide-react"
// import { paycashorder } from "@/servises/cart/pay-cash"
// import { shipping } from "@/types/cart-response"

// type Props = {
//   cartId: string
// }

// export default function Checkoutform({ cartId }: Props) {
//   const [loading, setLoading] = React.useState(false)

//   const form = useForm<shipping>({
//     defaultValues: {
//       details: "",
//       phone: "",
//       city: "",
//     },
//   })

//   async function onSubmit(data: shipping) {
//     try {
//       setLoading(true)

//       const response = await paycashorder(cartId, data)

//       if (response.status === "success") {
//         toast.success("Order will be delivered soon 🚚")
//         window.location.href = "/"
//       } else {
//         toast.error("Something went wrong")
//       }
//     } catch {
//       toast.error("Request failed")
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <Card className="w-full max-w-md mx-auto">
//       <CardHeader>
//         <CardTitle>Shipping Address</CardTitle>
//       </CardHeader>

//       <CardContent>
//         <form
//           id="checkout-form"
//           onSubmit={form.handleSubmit(onSubmit)}
//         >
//           <FieldGroup>

//             {/* details */}
//             <Controller
//               name="details"
//               control={form.control}
//               render={({ field, fieldState }) => (
//                 <Field data-invalid={fieldState.invalid}>
//                   <FieldLabel className="flex items-center gap-2">
//                     <FileText className="w-4 h-4" />
//                     Details
//                   </FieldLabel>
//                   <Input
//                     {...field}
//                     placeholder="Street, building, floor..."
//                   />
//                   {fieldState.invalid && (
//                     <FieldError errors={[fieldState.error]} />
//                   )}
//                 </Field>
//               )}
//             />

//             {/* phone */}
//             <Controller
//               name="phone"
//               control={form.control}
//               render={({ field, fieldState }) => (
//                 <Field data-invalid={fieldState.invalid}>
//                   <FieldLabel className="flex items-center gap-2">
//                     <Phone className="w-4 h-4" />
//                     Phone
//                   </FieldLabel>
//                   <Input
//                     {...field}
//                     placeholder="01010800921"
//                   />
//                   {fieldState.invalid && (
//                     <FieldError errors={[fieldState.error]} />
//                   )}
//                 </Field>
//               )}
//             />

//             {/* city */}
//             <Controller
//               name="city"
//               control={form.control}
//               render={({ field, fieldState }) => (
//                 <Field data-invalid={fieldState.invalid}>
//                   <FieldLabel className="flex items-center gap-2">
//                     <MapPin className="w-4 h-4" />
//                     City
//                   </FieldLabel>
//                   <Input
//                     {...field}
//                     placeholder="Cairo"
//                   />
//                   {fieldState.invalid && (
//                     <FieldError errors={[fieldState.error]} />
//                   )}
//                 </Field>
//               )}
//             />

//           </FieldGroup>
//         </form>
//       </CardContent>

//       <CardFooter>
//         <Button
//           type="submit"
//           form="checkout-form"
//           className="w-full"
//           disabled={loading}
//         >
//           {loading ? "Processing..." : "Confirm Order"}
//         </Button>
//       </CardFooter>
//     </Card>
//   )
// }
//////////////////////////////////////////////////////////////////////////////
/////////////////////////////////
/////////////////////
/////////////////
'use client'

import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Field, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Phone, MapPin, FileText } from 'lucide-react'
import { paycashorder } from '@/servises/cart/pay-cash'
import { shipping } from '@/types/cart-response'
import { payonlineorder } from '@/servises/cart/payonline'

export default function Checkoutform({ cartId }: { cartId: string }) {
  const [load, setLoad] = useState(false)
   const [isonline, setisonline] = useState(true)
  
  async function paycash(cartId: string, shippingAddress: shipping) {
    const response = await paycashorder(cartId, shippingAddress)
    console.log(response)
    if (response.status == 'success') {
      toast.success('order will delived soon ..')
      window.location.href = '/'
    } else {
      toast.error('error..')
    }
  }

  //online 
    async function payonline(cartId: string, shippingAddress: shipping) {
    const response = await payonlineorder(cartId, shippingAddress)
    console.log(response)
     if (response.status == 'success') {
      
      window.location.href = response.session.url
    } else {
      toast.error('error..')
    }
  }


  const form = useForm({
    defaultValues: {
      details: '',
      phone: '',
      city: '',
    },
  })

  async function submitForm(values: shipping) {
    setLoad(true)
    const shippingAddress = {
      ...values,
    }
    if(isonline){
        payonline(cartId, shippingAddress)

    }else{
        paycash(cartId, shippingAddress)

    }
     setLoad(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10">
      <Card className="w-full max-w-lg shadow-xl rounded-2xl border border-gray-100 bg-white">
        <CardHeader className="bg-green-50 rounded-t-2xl text-center">
          <CardTitle className="text-3xl font-bold text-green-700"> Address Details </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <form onSubmit={form.handleSubmit(submitForm)} className="space-y-5">
            <Field>
              <FieldLabel className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-gray-400" /> Details
              </FieldLabel>
              <Input {...form.register('details')} />
            </Field>
            <Field>
              <FieldLabel className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-gray-400" /> Phone
              </FieldLabel>
              <Input {...form.register('phone')} />
            </Field>
            <Field>
              <FieldLabel className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-gray-400" /> City
              </FieldLabel>
              <Input {...form.register('city')} />
            </Field>
            <Button
              onClick={()=>{setisonline(false)}}
              type="submit"
              className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-xl"
            >
              {load ? 'Loading...' : 'paycash'}
            </Button>
            <Button
               onClick={()=>{setisonline(true)}}
              type="submit"
              className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-xl"
            >
              {load ? 'Loading...' : 'payinline'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
