// Loading Spinner Component

interface LoadingSpinnerProps {
  message?: string
  size?: number
}

export default function LoadingSpinner({ message = 'Loading...', size = 48 }: LoadingSpinnerProps) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <div className="spinner" style={{ width: size, height: size }} aria-hidden="true"></div>
      {message && <div style={{ color: 'rgba(255,255,255,0.85)', fontWeight: 600 }}>{message}</div>}
    </div>
  )
}
