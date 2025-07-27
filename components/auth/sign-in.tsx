
"use client"

import { signIn } from "next-auth/react"
import { Button } from "../ui/button"
 
export default function SignIn() {
  return (
    <Button 
      onClick={() => signIn("google")} 
      className="flex rounded-2xl items-center space-x-2"
    >
      
      Sign In
    </Button>
  )
}
