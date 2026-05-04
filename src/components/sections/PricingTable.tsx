// PricingTable — generic reusable pricing table component
// Used for displaying service pricing by vehicle class

import { vehicleClasses } from '@/config/pricing'
import { formatPrice } from '@/lib/utils'

interface PricingRow {
  label: string
  small: number
  medium: number
  large: number
  xl: number
}

interface PricingTableProps {
  rows: PricingRow[]
  caption?: string
}

export default function PricingTable({ rows, caption }: PricingTableProps) {
  return (
    <div className="pricing-table-scroll">
      <table className="w-full min-w-[500px]">
        {caption && (
          <caption className="text-haven-muted text-xs text-left mb-3">{caption}</caption>
        )}
        <thead>
          <tr className="border-b border-haven-border">
            <th className="px-5 py-3 text-left text-haven-muted text-xs font-medium tracking-wide">Service</th>
            {Object.values(vehicleClasses).map((cls) => (
              <th key={cls.label} className="px-5 py-3 text-left text-haven-muted text-xs font-medium tracking-wide">
                {cls.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-haven-border/50 last:border-0">
              <td className="px-5 py-3.5 text-haven-silver text-sm">{row.label}</td>
              <td className="px-5 py-3.5 text-haven-white font-medium text-sm">{formatPrice(row.small)}</td>
              <td className="px-5 py-3.5 text-haven-white font-medium text-sm">{formatPrice(row.medium)}</td>
              <td className="px-5 py-3.5 text-haven-white font-medium text-sm">{formatPrice(row.large)}</td>
              <td className="px-5 py-3.5 text-haven-white font-medium text-sm">{formatPrice(row.xl)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
