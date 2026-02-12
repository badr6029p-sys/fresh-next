//navbar
//   return (
//     <nav className="bg-white shadow-md sticky top-0 z-50 py-3">
//       <div className="max-w-screen-xl mx-auto flex items-center justify-between p-4">

//         {/* الشعار */}
//         <Link href="/" className="flex items-center space-x-3 flex-shrink-0">
//           <Image
//             src={logo}
//             alt="logo"
//             width={120}
//             height={40}
//             priority
//           />
//         </Link>
// <ul className="flex space-x-4">
//             {path.map((elm) => (
//               <li key={elm.contect}>
//                 <Link
//                   href={elm.herf}
//                   className={`block py-2 px-3 rounded ${pathhead === elm.herf ? 'text-emerald-800 font-bold' : 'text-gray-800 hover:text-emerald-700'
//                     }`}
//                 >
//                   {elm.contect}
//                 </Link>
//               </li>
//             ))}
//           </ul>

//         {/* الروابط + أيقونات + auth */}
//         <div className="hidden md:flex  md:items-center md:space-x-6">

//           {/* روابط الموقع */}

          


//           {/* أيقونات التواصل */}
//           <ul className="flex space-x-4 ml-4">
//             <li>
//               <a href="https://www.tiktok.com" target="_blank" rel="noopener noreferrer">
//                 <FaTiktok className="w-5 h-5 text-gray-800 hover:text-emerald-700" />
//               </a>
//             </li>
//             <li>
//               <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
//                 <FaFacebookF className="w-5 h-5 text-gray-800 hover:text-emerald-700" />
//               </a>
//             </li>
//             <li>
//               <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer">
//                 <FaTwitter className="w-5 h-5 text-gray-800 hover:text-emerald-700" />
//               </a>
//             </li>
//             <li>
//               <a href="https://wa.me/201000000000" target="_blank" rel="noopener noreferrer">
//                 <FaWhatsapp className="w-5 h-5 text-gray-800 hover:text-emerald-700" />
//               </a>
//             </li>
//           </ul>

//           {/* تسجيل الدخول أو اسم المستخدم */}
//           <ul className="flex space-x-4 ml-4">
//             {status === 'authenticated' ? (
//               <>
//                 <li className="text-gray-800 px-2">Hi, {session?.user.name}</li>
//                 <li className='relative'>
//                   {cartdata?.numOfCartItems > 0 ? <span className='bg-green-400 text-white rounded-full p-0.5 absolute -top-[25px] start-3'>{cartdata?.numOfCartItems}</span> : ''}
                  
//                  <Link href={'/cart'}> 
//                   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
//   <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
// </svg></Link>
// </li>
//                 {/* <li className='cursor-pointer text-gray-800 hover:text-emerald-700 px-2' onClick={logout}>Logout</li> */}
//                 <DropdownMenuBasic logout={logout}/>
//               </>
//             ) : (
//               authpath.map((elm) => (
//                 <li key={elm.contect}>
//                   <Link
//                     href={elm.herf}
//                     className={`block py-2 px-3 rounded ${pathhead === elm.herf ? 'text-emerald-800 font-bold' : 'text-gray-800 hover:text-emerald-700'
//                       }`}
//                   >
//                     {elm.contect}
//                   </Link>
//                 </li>
//               ))
//             )}
//           </ul>

//         </div>

//         {/* زر الهامبرغر للموبايل */}
//         <button
//           onClick={changeIsOpen}
//           type="button"
//           className="md:hidden inline-flex items-center justify-center p-2 w-10 h-10 text-gray-800 rounded-md hover:bg-gray-100 hover:text-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-400"
//         >
//           <span className="sr-only">Open main menu</span>
//           <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeWidth={2} d="M5 7h14M5 12h14M5 17h14" />
//           </svg>
//         </button>

//       </div>

//       {/* قائمة الموبايل */}
//       {isopen && (
//         <div className="md:hidden bg-white border-t border-gray-200">
//           <ul className="flex flex-col p-4 space-y-2">
//             {path.map((elm) => (
//               <li key={elm.contect}>
//                 <Link
//                   href={elm.herf}
//                   className={`block py-2 px-3 rounded ${pathhead === elm.herf ? 'text-emerald-800 font-bold' : 'text-gray-800 hover:text-emerald-700'
//                     }`}
//                 >
//                   {elm.contect}
//                 </Link>
//               </li>
//             ))}

//             {/* أيقونات التواصل */}
//             <li className="flex space-x-4 mt-2">
//               <a href="https://www.tiktok.com" target="_blank" rel="noopener noreferrer"><FaTiktok /></a>
//               <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebookF /></a>
//               <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
//               <a href="https://wa.me/201000000000" target="_blank" rel="noopener noreferrer"><FaWhatsapp /></a>
//             </li>

//             {/* auth links */}
//             <li className="mt-2 flex flex-col space-y-1">
//               {status === 'authenticated' ? (
//                 <>
//                   <span className="text-gray-800">Hi, {session?.user.name}</span>
//                   <span className='cursor-pointer text-gray-800 hover:text-emerald-700' onClick={logout}>Logout</span>
                 
//                 </>
//               ) : (
//                 authpath.map((elm) => (
//                   <Link
//                     key={elm.contect}
//                     href={elm.herf}
//                     className={`block py-2 px-3 rounded ${pathhead === elm.herf ? 'text-emerald-800 font-bold' : 'text-gray-800 hover:text-emerald-700'
//                       }`}
//                   >
//                     {elm.contect}
//                   </Link>
//                 ))
//               )}
//             </li>
//           </ul>
//         </div>
//       )}

//     </nav>
//   )

// return (
//   <nav className="bg-white shadow-md sticky top-0 z-50">
//     <div className="max-w-screen-xl mx-auto px-4 py-10 flex items-center justify-between">

//       {/* Logo */}
//       <Link href="/" className="flex items-center">
//         <Image src={logo} alt="logo" width={120} height={40} priority />
//       </Link>

//       {/* Desktop Links */}
//       <ul className="hidden md:flex items-center space-x-6">
//         {path.map((elm) => (
//           <li key={elm.contect}>
//             <Link
//               href={elm.herf}
//               className={`transition ${
//                 pathhead === elm.herf
//                   ? "text-emerald-700 font-semibold"
//                   : "text-gray-700 hover:text-emerald-600"
//               }`}
//             >
//               {elm.contect}
//             </Link>
//           </li>
//         ))}
//       </ul>

//       {/* Right Side */}
//       <div className="hidden md:flex items-center space-x-5">

//         {/* Social */}
//         <div className="flex space-x-3 text-gray-700">
//           <FaTiktok className="hover:text-emerald-600 cursor-pointer" />
//           <FaFacebookF className="hover:text-emerald-600 cursor-pointer" />
//           <FaTwitter className="hover:text-emerald-600 cursor-pointer" />
//           <FaWhatsapp className="hover:text-emerald-600 cursor-pointer" />
//         </div>

//         {/* Auth */}
//         {status === "authenticated" ? (
//           <div className="flex items-center space-x-4">

//             {/* Cart */}
//             <Link href="/cart" className="relative">
//               {cartdata?.numOfCartItems > 0 && (
//                 <span className="absolute -top-2 -right-2 bg-emerald-600 text-white text-xs px-2 py-0.5 rounded-full">
//                   {cartdata?.numOfCartItems}
//                 </span>
//               )}
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 strokeWidth="1.5"
//                 stroke="currentColor"
//                 className="w-6 h-6 text-gray-700 hover:text-emerald-600"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
//                 />
//               </svg>
//             </Link>

//             <span className="text-gray-700">
//               Hi, {session?.user.name}
//             </span>

//             <button
//               onClick={logout}
//               className="text-gray-700 hover:text-emerald-600"
//             >
//               Logout
//             </button>
//           </div>
//         ) : (
//           <div className="flex space-x-4">
//             {authpath.map((elm) => (
//               <Link
//                 key={elm.contect}
//                 href={elm.herf}
//                 className="text-gray-700 hover:text-emerald-600"
//               >
//                 {elm.contect}
//               </Link>
//             ))}
//           </div>
//         )}
//       </div>

//       {/* Mobile Button */}
//       <button
//         onClick={changeIsOpen}
//         className="md:hidden text-gray-700"
//       >
//         <svg
//           className="w-6 h-6"
//           fill="none"
//           stroke="currentColor"
//           viewBox="0 0 24 24"
//         >
//           <path
//             strokeLinecap="round"
//             strokeWidth={2}
//             d="M4 6h16M4 12h16M4 18h16"
//           />
//         </svg>
//       </button>
//     </div>

//     {/* Mobile Menu */}
//     {isopen && (
//       <div className="md:hidden bg-white border-t">
//         <ul className="flex flex-col p-4 space-y-3">

//           {path.map((elm) => (
//             <Link
//               key={elm.contect}
//               href={elm.herf}
//               className="text-gray-700 hover:text-emerald-600"
//               onClick={() => setIsOpen(false)}
//             >
//               {elm.contect}
//             </Link>
//           ))}

//           <hr />

//           {status === "authenticated" ? (
//             <>
//               <span className="text-gray-700">
//                 Hi, {session?.user.name}
//               </span>

//               <Link
//                 href="/cart"
//                 className="text-gray-700 hover:text-emerald-600"
//               >
//                 Cart ({cartdata?.numOfCartItems || 0})
//               </Link>

//               <button
//                 onClick={logout}
//                 className="text-left text-gray-700 hover:text-emerald-600"
//               >
//                 Logout
//               </button>
//             </>
//           ) : (
//             authpath.map((elm) => (
//               <Link
//                 key={elm.contect}
//                 href={elm.herf}
//                 className="text-gray-700 hover:text-emerald-600"
//               >
//                 {elm.contect}
//               </Link>
//             ))
//           )}
//         </ul>
//       </div>
//     )}
//   </nav>
// )



////////////////////////////////
//dropdowen
import { Button } from "@/components/ui/button"
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuGroup,
//   DropdownMenuItem,
//   DropdownMenuLabel,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu"
// import Link from 'next/link';
// import userimage from "../../../assets/images/user.png";
// import Image from 'next/image'
// export function DropdownMenuBasic({ logout }) {
//   return (
//     <DropdownMenu>
//       <DropdownMenuTrigger asChild>
//         <Image alt='userimage' src={userimage}
//           width={30}
//             height={30} />
//       </DropdownMenuTrigger>
//       <DropdownMenuContent>
//         <DropdownMenuGroup>
//            <DropdownMenuItem>
//             <Link href={'/profile'}>profile</Link>
//            </DropdownMenuItem>
          
//            <DropdownMenuItem>
//             <span className="curser-pointer" onClick={logout}>logout</span>
//            </DropdownMenuItem>
          
//         </DropdownMenuGroup>
        
//       </DropdownMenuContent>
//     </DropdownMenu>
//   )
// }  




/////////////////////////////////////////
//cartproduct


// // 'use client'

// // import { useState, useEffect } from "react"
// // import Link from "next/link"
// // import toast from "react-hot-toast"
// // import { Heart } from "lucide-react"
// // import { useSession } from "next-auth/react"

// // import { Badge } from "@/components/ui/badge"
// // import {
// //   Card,
// //   CardAction,
// //   CardDescription,
// //   CardHeader,
// //   CardTitle,
// // } from "@/components/ui/card"
// // import { ProuductItem } from "@/types/productinterface"
// // import AddBtn from "../addbtn/addbtn"

// // export function ProductCart({ prod }: { prod: ProuductItem }) {

// //   const [inWishlist, setInWishlist] = useState(false)
// //   const [loading, setLoading] = useState(false)

// //   const { data: session } = useSession()

// //   // ✅ نجلب الـ wishlist لما الصفحة تتحمل
// //   useEffect(() => {
// //     async function fetchWishlist() {
// //       if (!session?.user?.token) return

// //       try {
// //         const res = await fetch('https://ecommerce.routemisr.com/api/v1/wishlist', {
// //           headers: {
// //             "Content-Type": "application/json",
// //             token: session.user.token,
// //           },
// //         })
// //         const data = await res.json()

// //         // إذا المنتج موجود في wishlist نخلي القلب أحمر
// //         const exists = data.data.some(
// //           (item: { _id: string }) => item._id === prod._id
// //         )
// //         setInWishlist(exists)
// //       } catch (err) {
// //         console.log("Error fetching wishlist", err)
// //       }
// //     }

// //     fetchWishlist()
// //   }, [session, prod._id])

// //   async function toggleWishlist(e: React.MouseEvent) {
// //     e.preventDefault()
// //     e.stopPropagation()

// //     const token = session?.user?.token

// //     if (!token) {
// //       toast.error("Please login first")
// //       return
// //     }

// //     try {
// //       setLoading(true)

// //       const url = inWishlist
// //         ? `https://ecommerce.routemisr.com/api/v1/wishlist/${prod._id}`
// //         : `https://ecommerce.routemisr.com/api/v1/wishlist`

// //       const method = inWishlist ? "DELETE" : "POST"

// //       const res = await fetch(url, {
// //         method,
// //         headers: {
// //           "Content-Type": "application/json",
// //           token: token,
// //         },
// //         body: inWishlist ? null : JSON.stringify({ productId: prod._id }),
// //       })

// //       if (!res.ok) throw new Error()

// //       setInWishlist(!inWishlist)

// //       toast.success(
// //         inWishlist
// //           ? "Removed from wishlist"
// //           : "Added to wishlist ❤️"
// //       )

// //     } catch (err) {
// //       toast.error("Something went wrong")
// //     } finally {
// //       setLoading(false)
// //     }
// //   }

// //   return (
// //     <Card className="relative mx-auto w-full max-w-sm pt-0 bg-white shadow-lg rounded-lg hover:shadow-2xl transition-shadow duration-300">

// //       {/* ❤️ Wishlist */}
// //       <button
// //         onClick={toggleWishlist}
// //         disabled={loading}
// //         className="absolute top-3 right-3 z-20 bg-white rounded-full p-2 shadow"
// //       >
// //         <Heart
// //           className={`w-5 h-5 transition ${
// //             inWishlist ? "fill-red-500 text-red-500" : "text-gray-400"
// //           }`}
// //         />
// //       </button>

// //       <Link href={`/Proudactdatalis/${prod._id}`}>
// //         <img
// //           src={prod.imageCover}
// //           alt={prod.title.split(" ").slice(0, 2).join(" ")}
// //           className="w-full h-64 object-cover rounded-t-lg"
// //         />

// //         <CardHeader className="p-4">
// //           <CardAction>
// //             <Badge className="bg-emerald-100 text-emerald-800">
// //               {prod.brand.name}
// //             </Badge>
// //           </CardAction>

// //           <CardTitle className="text-gray-800 font-semibold mt-2">
// //             {prod.title}
// //           </CardTitle>

// //           <CardDescription className="my-3 text-gray-600">
// //             <div className="flex justify-between items-center">
// //               <span className="text-emerald-700 font-bold">
// //                 {prod.price} EGP
// //               </span>

// //               <span className="flex items-center gap-1 text-yellow-400">
// //                 {prod.ratingsAverage} ⭐
// //               </span>
// //             </div>
// //           </CardDescription>
// //         </CardHeader>
// //       </Link>

// //       <AddBtn productId={prod._id} />
// //     </Card>
// //   )
// // }




// // import { Badge } from "@/components/ui/badge" import { Button } from "@/components/ui/button" import Link from "next/link"; import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardTitle, } from "@/components/ui/card" import { ProuductItem } from "@/types/productinterface" import AddBtn from "../addbtn/addbtn"; export function ProductCart({prod}:{prod : ProuductItem }) { return ( <Card className="relative mx-auto w-full max-w-sm pt-0 bg-white shadow-lg rounded-lg hover:shadow-2xl transition-shadow duration-300"> <Link href={/Proudactdatalis/${prod._id}}> <img src={prod.imageCover} alt={ prod.title.split(' ').slice(0, 2).join(' ') } className="w-full h-64 object-cover rounded-t-lg" /> <CardHeader className="p-4"> <CardAction> <Badge variant="secondary" className="bg-emerald-100 text-emerald-800"> {prod.brand.name} </Badge> </CardAction> <CardTitle className="text-gray-800 font-semibold mt-2">{prod.title}</CardTitle> <CardDescription className="my-3 text-gray-600"> <div className="flex justify-between items-center"> <span className="text-emerald-700 font-bold">{prod.price} EGP</span> <span className="flex items-center gap-1 text-yellow-400"> {prod.ratingsAverage} <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"> <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" /> </svg> </span> </div> </CardDescription> </CardHeader> </Link> <AddBtn productId={prod._id}/> </Card> ) }




// //last
// // "use client";

// // import { useState, useEffect } from "react";
// // import Link from "next/link";
// // import toast from "react-hot-toast";
// // import { Heart } from "lucide-react";
// // import { useSession } from "next-auth/react";

// // import { Badge } from "@/components/ui/badge";
// // import { Card, CardAction, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// // import { ProuductItem } from "@/types/productinterface";
// // import AddBtn from "../addbtn/addbtn";

// // export function ProductCart({ prod }: { prod: ProuductItem }) {
// //   const [inWishlist, setInWishlist] = useState(false);
// //   const [loading, setLoading] = useState(false);

// //   const { data: session, status } = useSession();

// //   // ✅ نجلب wishlist لما الصفحة تتحمل
// //   useEffect(() => {
// //     async function fetchWishlist() {
// //       if (!session?.user?.token) return;

// //       try {
// //         const res = await fetch('https://ecommerce.routemisr.com/api/v1/wishlist', {
// //           headers: {
// //             "Content-Type": "application/json",
// //             token: session.user.token,
// //           },
// //         });
// //         const data = await res.json();

// //         const exists = data.data.some((item: { _id: string }) => item._id === prod._id);
// //         setInWishlist(exists);
// //       } catch (err) {
// //         console.log("Error fetching wishlist", err);
// //       }
// //     }

// //     if (status === "authenticated") fetchWishlist();
// //   }, [session, prod._id, status]);

// //   async function toggleWishlist(e: React.MouseEvent) {
// //     e.preventDefault();
// //     e.stopPropagation();

// //     if (!session?.user?.token) {
// //       toast.error("Please login first");
// //       return;
// //     }

// //     const token = session.user.token;

// //     const url = inWishlist
// //       ? `https://ecommerce.routemisr.com/api/v1/wishlist/${prod._id}`
// //       : `https://ecommerce.routemisr.com/api/v1/wishlist`;

// //     const method = inWishlist ? "DELETE" : "POST";

// //     try {
// //       setLoading(true);
// //       const res = await fetch(url, {
// //         method,
// //         headers: {
// //           "Content-Type": "application/json",
// //           token,
// //         },
// //         body: inWishlist ? null : JSON.stringify({ productId: prod._id }),
// //       });

// //       if (!res.ok) throw new Error();

// //       setInWishlist(!inWishlist);
// //       toast.success(inWishlist ? "Removed from wishlist" : "Added to wishlist ❤️");
// //     } catch (err) {
// //       toast.error("Something went wrong");
// //     } finally {
// //       setLoading(false);
// //     }
// //   }

// //   if (status === "loading") return <p>Loading...</p>;

// //   return (
// //     <Card className="relative mx-auto w-full max-w-sm pt-0 bg-white shadow-lg rounded-lg hover:shadow-2xl transition-shadow duration-300">
// //       <button
// //         onClick={toggleWishlist}
// //         disabled={loading}
// //         className="absolute top-3 right-3 z-20 bg-white rounded-full p-2 shadow"
// //       >
// //         <Heart className={`w-5 h-5 transition ${inWishlist ? "fill-red-500 text-red-500" : "text-gray-400"}`} />
// //       </button>

// //       <Link href={`/Proudactdatalis/${prod._id}`}>
// //         <img src={prod.imageCover} alt={prod.title} className="w-full h-64 object-cover rounded-t-lg" />

// //         <CardHeader className="p-4">
// //           <CardAction>
// //             <Badge className="bg-emerald-100 text-emerald-800">{prod.brand.name}</Badge>
// //           </CardAction>
// //           <CardTitle className="text-gray-800 font-semibold mt-2">{prod.title}</CardTitle>
// //           <CardDescription className="my-3 text-gray-600">
// //             <div className="flex justify-between items-center">
// //               <span className="text-emerald-700 font-bold">{prod.price} EGP</span>
// //               <span className="flex items-center gap-1 text-yellow-400">{prod.ratingsAverage} ⭐</span>
// //             </div>
// //           </CardDescription>
// //         </CardHeader>
// //       </Link>

// //       <AddBtn productId={prod._id} />
// //     </Card>
// //   );
// // }




// import { Badge } from "@/components/ui/badge"
// import { Button } from "@/components/ui/button"
// import Link from "next/link";
// import {
//   Card,
//   CardAction,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { ProuductItem } from "@/types/productinterface";
// import AddBtn from "../addbtn/addbtn";

// export function ProductCart({ prod }: { prod: ProuductItem }) {
//   return (
//     <Card className="relative mx-auto w-full max-w-sm pt-0 bg-white shadow-lg rounded-lg hover:shadow-2xl transition-shadow duration-300">
      
//       <Link href={`/Proudactdatalis/${prod._id}`}>
//         <img
//           src={prod.imageCover}
//           alt={prod.title.split(" ").slice(0, 2).join(" ")}
//           className="w-full h-64 object-cover rounded-t-lg"
//         />

//         <CardHeader className="p-4">
//           <CardAction>
//             <Badge variant="secondary" className="bg-emerald-100 text-emerald-800">
//               {prod.brand.name}
//             </Badge>
//           </CardAction>

//           <CardTitle className="text-gray-800 font-semibold mt-2">
//             {prod.title}
//           </CardTitle>

//           <CardDescription className="my-3 text-gray-600">
//             <div className="flex justify-between items-center">
//               <span className="text-emerald-700 font-bold">{prod.price} EGP</span>
//               <span className="flex items-center gap-1 text-yellow-400">
//                 {prod.ratingsAverage} 
//                 <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   fill="none"
//                   viewBox="0 0 24 24"
//                   strokeWidth={1.5}
//                   stroke="currentColor"
//                   className="w-5 h-5"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"
//                   />
//                 </svg>
//               </span>
//             </div>
//           </CardDescription>
//         </CardHeader>
//       </Link>

//       <AddBtn productId={prod._id} />
//     </Card>
//   );
// }







//////////////////////////////////
//checkout 


{/* <Checkoutform></Checkoutform> */}
 
  {/* <Checkoutform cartId={cartId}></Checkoutform> */}
//الاصل الي فوق 
// import Checkoutform from '@/app/_componet/Checkoutform/Checkoutform'

// export default function Page({ params }: { params: { cartId: string } }) {
//   return <Checkoutform cartId={params.cartId} />
// }
// export default function Page() {
//   return <h1>Checkout works</h1>
// }

// import Checkoutform from '@/app/_componet/Checkoutform/Checkoutform'
// import React from 'react'

// type Props = {
//   params: {
//     cartId: string
//   }
// }

// export default function Checkout({ params }: Props) {
//   const { cartId } = params

//   return (
//     <>
//       <p className="text-center mt-4 font-semibold">
//         Cart ID: {cartId}
//       </p>

//       <Checkoutform cartId={cartId} />
//     </>
//   )
// }


//////////////////////////////
//provider

// "use client";
// import { SessionProvider } from "next-auth/react";
// import React from "react";

// export default function NextAuthProvider({ children, session }: { children: React.ReactNode, session?: any }) {
//   return (
//     <SessionProvider session={session}>
//       {children}
//     </SessionProvider>
//   );
// }
////////////////////////
//wishlist 
// 'use client'

// import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
// import toast from 'react-hot-toast'
// import Image from 'next/image'
// import Link from 'next/link'

// import { wishlistResponse } from '@/types/wishlist-response'
// import { removewishlistitem } from '@/servises/wishlist/remove'
// import wishlistImg from '@/assets/images/cart.png' // غيرها لو عندك صورة تانية

// export default function Wishlist() {
//   const queryClient = useQueryClient()

//   const { data, isLoading, isError } = useQuery<wishlistResponse>({
//     queryKey: ['get-wishlist'],
//     queryFn: async () => {
//       const res = await fetch('/api/wishlist')
//       return res.json()
//     }
//   })

//   const { mutate: removeItem } = useMutation({
//     mutationFn: removewishlistitem,
//     onSuccess: () => {
//       toast.success('Removed from wishlist')
//       queryClient.invalidateQueries({ queryKey: ['get-wishlist'] })
//     },
//     onError: () => toast.error('Error')
//   })

//   if (isLoading) return <h2>Loading...</h2>
//   if (isError) return <h2>Error</h2>

//   return (
//     <>
//       {data?.count > 0 ? (
//         <div className="grid grid-cols-4 gap-5">
//           {data.data.map((prod) => (
//             <div key={prod._id} className="border p-4 rounded">
//               <Link href={`/Proudactdatalis/${prod._id}`}>
//                 <Image
//                   src={prod.imageCover}
//                   alt={prod.title}
//                   width={200}
//                   height={200}
//                   className="mx-auto"
//                 />
//                 <h3 className="font-bold mt-2">{prod.title}</h3>
//                 <p className="text-green-500">{prod.price} EGP</p>
//               </Link>

//               <button
//                 onClick={() => removeItem(prod._id)}
//                 className="mt-3 text-red-500 hover:underline"
//               >
//                 Remove
//               </button>
//             </div>
//           ))}
//         </div>
//       ) : (
//         <Image src={wishlistImg} alt="wishlist" width={250} height={150} />
//       )}
//     </>
//   )
// }

//////////////////////////
//acess token 
// import { decode } from "next-auth/jwt";
// import { cookies } from "next/headers";

// export async function getaccesstoken() {
//   const cookieStore = await cookies();

//   const sessionToken =
//     cookieStore.get("next-auth.session-token")?.value ||
//     cookieStore.get("__Secure-next-auth.session-token")?.value;

//   if (!sessionToken) return null;

//   const decoded: any = await decode({
//     token: sessionToken,
//     secret: process.env.NEXTAUTH_SECRET!,
//   });

//   console.log("ACCESS TOKEN =>", decoded?.token || decoded?.accessToken);

//   return decoded?.token || decoded?.accessToken || null;
// } 

////////////////////////
//next.ts

// import { NextAuthOptions } from "next-auth";
// import Credentials from "next-auth/providers/credentials";
// import { faillogin, successlogin } from "./types/authinterface";

// export const authOptions: NextAuthOptions = {
//   pages: {
//     signIn: '/login'
//   },
//   providers: [
//     Credentials({
//       name: 'Credentials',
//       credentials: {
//         email: {},
//         password: {}
//       },
//       authorize: async (credentials) => {
//         const response = await fetch(`${process.env.API}/auth/signin`, {
//           method: "POST",
//           body: JSON.stringify({
//             email: credentials?.email,
//             password: credentials?.password
//           }),
//           headers: {
//             'Content-type': 'application/json'
//           }
//         });

//         const payload: faillogin | successlogin = await response.json();

//         if ('token' in payload) {
//           return {
//             id: payload.user.email,
//             name: payload.user.name,
//             email: payload.user.email,
//             token: payload.token
//           };
//         } else {
//           throw new Error('Invalid credentials');
//         }
//       }
//     })
//   ],
//   callbacks: {
//     jwt: ({ token, user }) => {
//       if (user) {
//         token.user = {
//           name: user.name,
//           email: user.email
//         };
//         token.token = user.token; // ✅ تخزين التوكن
//       }
//       return token;
//     },
//     session: ({ session, token }) => {
//       session.user = token.user;
//       session.user.token = token.token; // ✅ إضافة التوكن للـ session
//       return session;
//     }
//   },
//   session: {
//     strategy: "jwt"
//   }
// };

///////////////////
//