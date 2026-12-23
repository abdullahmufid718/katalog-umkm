interface StatusBadgeProps {
    label: string
    variant: 'success' | 'warning' | 'danger' | 'neutral'
}

function StatusBadge({ label, variant }: StatusBadgeProps) {
    return (
        <span className={`status-badge badge-${variant}`}>
            <span className="status-badge-dot" aria-hidden="true" />
            {label}
        </span>
    )
}

export default StatusBadge