type StatCardProps = {
  label: string
  value: string | number
}

export function StatCard({
  label,
  value,
}: StatCardProps) {
  return (
    <article>
      <p>{label}</p>
      <strong>{value}</strong>
    </article>
  )
}