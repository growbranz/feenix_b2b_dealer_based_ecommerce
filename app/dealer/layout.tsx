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

  // Check if dealer is verified
  if (profile) {
    const dealerStatus = (profile as any).dealer_status
    if (!dealerStatus || dealerStatus !== 'VERIFIED') {
      redirect('/auth/approval-status')
    }
  }

  return <DealerShell profile={profile}>{children}</DealerShell>
}
