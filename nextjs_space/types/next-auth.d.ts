
import NextAuth from 'next-auth'

declare module 'next-auth' {
  interface Session {
    user: {
      id: string
      name?: string | null
      email?: string | null
      image?: string | null
      role?: string
      businessType?: string
      companyName?: string
    }
  }

  interface User {
    id: string
    role?: string
    businessType?: string
    companyName?: string
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    role?: string
    businessType?: string
    companyName?: string
  }
}
