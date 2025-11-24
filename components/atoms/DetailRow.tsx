type DetailRowProps = {
  label: string;
  value?: string;
  children?: React.ReactNode;
  hasBorder?: boolean;
}

export const DetailRow = ({ label, value, children, hasBorder = true }: DetailRowProps) => {
  return (
    <div className={hasBorder ? 'border-b pb-2' : ''}>
      <p className="font-semibold text-sm mb-1" style={{ color: 'var(--app-detail-label)' }}>{label}</p>
      {children || <p className="text-sm text-muted-foreground dark:text-white">{value}</p>}
    </div>
  );
}
