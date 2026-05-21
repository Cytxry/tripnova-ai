import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/shared/page-header";
import { GroupWallet } from "@/components/wallet/group-wallet";

export default function WalletPage() {
  return (
    <AppShell>
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <PageHeader
          eyebrow="Group wallet"
          title="Split trip costs without awkward math"
          description="Create group expenses, track budget health, minimize settlements, and require everyone to approve before the wallet becomes payment-ready."
        />
        <div className="mt-10">
          <GroupWallet />
        </div>
      </main>
    </AppShell>
  );
}
