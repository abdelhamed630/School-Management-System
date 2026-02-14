"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { FinanceView } from "@/components/finance/finance-view"

export default function FinancePage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Finance
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage tuition payments, invoices, and financial reports.
          </p>
        </div>
        <FinanceView />
      </div>
    </DashboardLayout>
  )
}
