import { redirect } from 'next/navigation'
import { createServerClient } from '@/lib/supabaseServer'

export default async function Home() {
  const supabase = createServerClient()
  const { data: { session } } = await supabase.auth.getSession()

  if (session) {
    redirect('/dashboard')
  } else {
    redirect('/login')
  }
}
