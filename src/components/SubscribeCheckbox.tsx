'use client';

interface SubscribeCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
}

// Email opt in shown on every lead form; FiDi CRM subscribes the person when it is ticked.
export default function SubscribeCheckbox({
  checked,
  onChange,
  disabled,
  className = '',
}: SubscribeCheckboxProps) {
  return (
    <label
      className={`font-secondary flex cursor-pointer items-center gap-3 text-sm text-gray-700 ${className}`}
    >
      <input
        type="checkbox"
        name="subscribe"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        disabled={disabled}
        className="accent-primary h-4 w-4 shrink-0 cursor-pointer"
      />
      Send me news and special offers from 48 Wall Street
    </label>
  );
}
