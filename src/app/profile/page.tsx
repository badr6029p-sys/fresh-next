"use client"

import Link from "next/link"
import { useSession } from "next-auth/react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Settings, Lock } from "lucide-react"

export default function ProfilePage() {
  const { data: session, status } = useSession()

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <Card className="w-full max-w-lg rounded-2xl shadow-sm border">
        <CardContent className="p-8 space-y-6">

          {/* Header */}
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-emerald-600 text-white flex items-center justify-center text-2xl font-semibold">
              {session?.user?.name?.[0]?.toUpperCase()}
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-800">
                {session?.user?.name}
              </h2>
              <p className="text-sm text-gray-500">
                {session?.user?.email}
              </p>
            </div>
          </div>

          <hr />

          {/* Actions */}
          <div className="space-y-3">
            <Link href="/update-user-data">
              <Button
                variant="outline"
                className="w-full justify-start gap-3 py-6"
              >
                <Settings className="w-5 h-5 text-emerald-600" />
                Update Profile Data
              </Button>
            </Link>

            <Link href="/update-password">
              <Button
                variant="outline"
                className="w-full justify-start gap-3 py-6"
              >
                <Lock className="w-5 h-5 text-emerald-600" />
                Change Password
              </Button>
            </Link>
          </div>

        </CardContent>
      </Card>
    </div>
  )
}
