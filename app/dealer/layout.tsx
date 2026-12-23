import { getCurrentUserProfile } from "@/lib/auth/auth.helpers"
import { DealerShell } from "@/components/dealer/shell"
import { redirect } from "next/navigation"

export default async function DealerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const userProfile = await getCurrentUserProfile()
  const profile = userProfile?.profile || null

  if (!profile) {
    redirect('/auth/login')
  }

  // Allow ADMIN role to access dealer product pages without dealer_status check
  const userRole = (profile as any).role
  if (userRole === 'ADMIN') {
    return <DealerShell profile={profile}>{children}</DealerShell>
  }

  // Check if dealer is verified - redirect before rendering any client components
  const dealerStatus = (profile as any).dealer_status
  if (!dealerStatus || dealerStatus !== 'VERIFIED') {
    redirect('/auth/approval-status')
  }

  return <DealerShell profile={profile}>{children}</DealerShell>
}
