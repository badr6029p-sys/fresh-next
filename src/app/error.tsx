// 'use client'

// import Image from 'next/image'
// import errorImage from '../assets/images/404 (1).png' // غيري للصورة اللي عندك

// export default function ErrorPage() {
//   return (
//     <div 
//       style={{
//         width: '100vw',
//         height: '100vh',
//         display: 'flex',
//         justifyContent: 'center',
//         alignItems: 'center',
//         backgroundColor: '#f0f0f0'
//       }}
//     >
//       <Image 
//         src={errorImage} 
//         alt="Error" 
//         style={{ maxWidth: '90%', maxHeight: '90%', objectFit: 'contain' }}
//         priority
//       />
//     </div>
//   )
// }
"use client"
import Image from "next/image";
import errorImage from '../assets/images/error.png'
export default function NotFound() {
  return (
    <main className="flex items-center justify-center min-h-screen bg-white">
      <Image
        src="/404-image.png"  
        alt="404 Error"
        width={400}
        height={300}
        priority
      />
    </main>
  );
}
