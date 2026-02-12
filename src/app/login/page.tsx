'use client'
import React, { useState } from 'react'
import { Controller, useForm } from "react-hook-form"
import { zodResolver } from '@hookform/resolvers/zod'
import { signIn } from "next-auth/react"
import toast from 'react-hot-toast'
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Mail, Lock } from 'lucide-react'
import bgImage from '../../assets/images/light-patten.svg'
import { LoginSchema } from '@/schema/Loginschema'
import { useSearchParams } from 'next/navigation'

export default function Login() {
  const searchparams = useSearchParams()
  const callbackurl = searchparams.get('callback-url')

  const [load, setload] = useState(false)

  const form = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
    resolver: zodResolver(LoginSchema),
    mode: 'onBlur'
  })

  async function submitform(values: any) {
    setload(true)

    const response = await signIn("credentials", {
      email: values.email,
      password: values.password,
      callbackUrl: callbackurl ?? '/',
      redirect: false
    })

    if (response?.ok) {
      toast.success('Login successful')
      setTimeout(() => {
        window.location.href = response.url || '/'
      }, 2000)
    } else {
      toast.error('Email or password is incorrect')
    }

    setload(false)
  }

  const fields = [
    { name: 'email', label: 'Email', icon: <Mail className='w-5 h-5 text-gray-400' /> },
    { name: 'password', label: 'Password', icon: <Lock className='w-5 h-5 text-gray-400' /> },
  ]

  return (
    <div
      className='min-h-screen flex items-center justify-center px-4 py-10 bg-cover bg-center'
      style={{ backgroundImage: `url(${bgImage.src})` }}
    >
      <Card className='w-full max-w-md shadow-xl rounded-2xl border border-gray-100 bg-white/90 backdrop-blur-md'>
        <CardHeader className='bg-green-50 rounded-t-2xl text-center'>
          <CardTitle className='text-3xl font-bold text-green-700'>Login NOW</CardTitle>
        </CardHeader>

        <CardContent className='p-6'>
          <form onSubmit={form.handleSubmit(submitform)} className='space-y-5'>
            {fields.map(field => (
              <Controller
                key={field.name}
                name={field.name as any}
                control={form.control}
                render={({ field: f, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel className='flex items-center gap-2 text-gray-700 font-medium'>
                      {field.icon} {field.label}:
                    </FieldLabel>
                    <Input
                      type={field.name === 'password' ? 'password' : 'text'}
                      {...f}
                      placeholder={`Enter ${field.label.toLowerCase()}...`}
                      className='bg-white border border-gray-300 rounded-xl focus:border-green-500 focus:ring-1 focus:ring-green-400 py-2 px-3'
                      aria-invalid={fieldState.invalid}
                    />
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                  </Field>
                )}
              />
            ))}

         
            <div className="flex justify-center">
              <a
                href="/forgot-password"
                className="text-sm text-green-600 hover:underline"
              >
                Forgot Password?
              </a>
            </div>

            <Button
              disabled={load}
              type='submit'
              className='w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-xl flex justify-center items-center gap-2'
            >
              {load ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="animate-spin w-6 h-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99"
                  />
                </svg>
              ) : (
                'Login'
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
