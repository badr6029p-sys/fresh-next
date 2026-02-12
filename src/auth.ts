// import { NextAuthOptions } from "next-auth";
// import Credentials from "next-auth/providers/credentials";
// import GoogleProvider from "next-auth/providers/google";
// import { faillogin, successlogin } from "./types/authinterface";
// import { error } from "console";



// export const authOptions: NextAuthOptions = {
//     pages: {
//         signIn: '/login'
//     },
//     providers: [
//         Credentials({
//             name: 'Credentials',
//             credentials: {
//                 email: {},
//                 password: {}
//             },
//             authorize: async (Credentials) => {
//                 const response = await fetch(`${process.env.API}/auth/signin`, {
//                     method: "POST",
//                     body: JSON.stringify({
//                         email: Credentials?.email,
//                         password: Credentials?.password
//                     }),
//                     headers: {
//                         'Content-type': 'application/json'
//                     }
//                 });
//                 const payload: faillogin | successlogin = await response.json();
//                 console.log(payload)
//                 if ('token' in payload) {
//                     return {
//                         id: payload.user.email,
//                         user: {
//                             name: payload.user.name,
//                             email: payload.user.email
//                         },
//                         token: payload.token
//                     };


//                 } else {
//                     throw new Error('error...')
//                 }

//             }
//         })
//     ],
//     callbacks: {
//         jwt: ({ token, user }) => {
//             if (user) {
//                 token.user = user.user
//                 token.token = user.token
//             }


//             return token

//         },
//         session: ({ session, token }) => {

//             session.user = token.user
//             return session

//         }
//     }

// };
import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import { faillogin, successlogin } from "./types/authinterface";

export const authOptions: NextAuthOptions = {
  pages: {
    signIn: '/login',
  },
  providers: [
    Credentials({
      name: 'Credentials',
      credentials: {
        email: {},
        password: {}
      },
      authorize: async (Credentials) => {
        const response = await fetch(`${process.env.API}/auth/signin`, {
          method: "POST",
          body: JSON.stringify({
            email: Credentials?.email,
            password: Credentials?.password
          }),
          headers: {
            'Content-type': 'application/json'
          }
        });
        const payload: faillogin | successlogin = await response.json();
        console.log(payload)
        if ('token' in payload) {
          // ضفنا role افتراضي علشان TypeScript يبطل يشتكي
          return {
            id: payload.user.email,
            user: {
              name: payload.user.name,
              email: payload.user.email,
              role: payload.user.role || "user"
            },
            token: payload.token
          };
        } else {
          throw new Error('error...')
        }
      }
    })
  ],
  callbacks: {
    jwt: ({ token, user }) => {
      if (user) {
        token.user = user.user
        token.token = user.token
      }
      return token
    },
    session: ({ session, token }) => {
      session.user = token.user
      return session
    }
  }
};
