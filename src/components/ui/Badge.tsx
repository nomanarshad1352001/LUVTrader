const v: Record<string, string> = {
  active: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  paused: 'bg-gray-100 text-gray-500 border-gray-200',
  single_month: 'bg-blue-100 text-blue-700 border-blue-200',
  tap: 'bg-amber-100 text-amber-700 border-amber-200',
  tap_retainer: 'bg-amber-100 text-amber-700 border-amber-200',
  assisted: 'bg-purple-100 text-purple-700 border-purple-200',
  cancelled: 'bg-red-100 text-red-700 border-red-200',
  sold: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  expired: 'bg-gray-100 text-gray-400 border-gray-200',
  info: 'bg-sky-100 text-sky-700 border-sky-200',
  warning: 'bg-amber-100 text-amber-700 border-amber-200',
  danger: 'bg-red-100 text-red-700 border-red-200',
  success: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  premium: 'bg-sw-blue/10 text-sw-blue border-sw-blue/20',
  missing_data: 'bg-orange-100 text-orange-700 border-orange-200',
  missing_payment: 'bg-red-100 text-red-700 border-red-200',
  unusual: 'bg-purple-100 text-purple-700 border-purple-200',
};
const labels: Record<string, string> = {
  active: 'Active', paused: 'Paused', single_month: 'Single Month', tap: 'TAP',
  tap_retainer: 'TAP Retainer', assisted: 'Assisted', cancelled: 'Cancelled',
  sold: 'Sold', expired: 'Expired', premium: 'Premium',
  missing_data: 'Missing Data', missing_payment: 'Missing Payment', unusual: 'Flagged',
};

export default function Badge({ variant, label, className = '' }: { variant: string; label?: string; className?: string }) {
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold border tracking-wide uppercase ${v[variant] || v.info} ${className}`}>
      {label || labels[variant] || variant}
    </span>
  );
}
