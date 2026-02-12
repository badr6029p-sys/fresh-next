'use client'
import React, { useState } from 'react'
import * as z from "zod";
import { Controller, useForm } from "react-hook-form"
import toast from 'react-hot-toast';
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { zodResolver } from '@hookform/resolvers/zod';
import { RegisterSchema } from '@/schema/RegisterSchema'
import { Mail, Lock, User, Phone } from 'lucide-react'
import bgImage from '../../assets/images/light-patten.svg' // ضع هنا مسار الصورة

export default function Register() {
  const [load, setload] = useState(false)
  const form = useForm({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      repassword: '',
      phone: ''
    },
    resolver: zodResolver(RegisterSchema),
    mode: 'onBlur'
  })

  async function submitform(values: z.infer<typeof RegisterSchema>) {
    try {
      setload(true)
      const res = await fetch(
        'https://ecommerce.routemisr.com/api/v1/auth/signup',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: values.name,
            email: values.email,
            password: values.password,
            rePassword: values.repassword,
            phone: values.phone,
          }),
        }
      );
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.message || 'Register failed');
        return;
      }
      toast.success('Account created successfully');
      setTimeout(() => {
        window.location.href = '/login';
      }, 2000);
    } catch (error) {
      toast.error('Something went wrong');
    } finally {
      setload(false);
    }
  }

  const fields = [
    { name: 'name', label: 'Name', icon: <User className='w-5 h-5 text-gray-400' /> },
    { name: 'email', label: 'Email', icon: <Mail className='w-5 h-5 text-gray-400' /> },
    { name: 'password', label: 'Password', icon: <Lock className='w-5 h-5 text-gray-400' /> },
    { name: 'repassword', label: 'Re-Password', icon: <Lock className='w-5 h-5 text-gray-400' /> },
    { name: 'phone', label: 'Phone', icon: <Phone className='w-5 h-5 text-gray-400' /> },
  ]

  return (
    <div
      className='min-h-screen flex items-center justify-center px-4 py-10 bg-cover bg-center'
      style={{ backgroundImage: `url(${bgImage.src})` }}
    >
      <Card className='w-full max-w-lg shadow-xl rounded-2xl border border-gray-100 bg-white/90 backdrop-blur-md'>
        <CardHeader className='bg-green-50 rounded-t-2xl text-center'>
          <CardTitle className='text-3xl font-bold text-green-700'>Register NOW</CardTitle>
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
                      type={field.name.includes('password') ? 'password' : 'text'}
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
                'Register'
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
