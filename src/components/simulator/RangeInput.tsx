'use client'

/**
 * A native range input with a Prism track: the filled part carries the brand
 * gradient, the thumb is a white disc with a violet ring. Native, so keyboard,
 * touch and screen readers work without extra code.
 */
export function RangeInput({
  min,
  max,
  step,
  value,
  onChange,
  label,
  valueText,
  className = '',
}: {
  min: number
  max: number
  step: number
  value: number
  onChange: (v: number) => void
  label: string
  valueText: string
  className?: string
}) {
  const pct = ((value - min) / (max - min)) * 100
  return (
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      aria-label={label}
      aria-valuetext={valueText}
      className={`h-6 w-full cursor-pointer appearance-none bg-transparent focus-visible:outline-none
        [&::-webkit-slider-runnable-track]:h-1.5 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:[background:var(--sim-track)]
        [&::-webkit-slider-thumb]:-mt-[7px] [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-brand-violet-strong [&::-webkit-slider-thumb]:bg-surface-raised [&::-webkit-slider-thumb]:shadow-[0_2px_10px_rgba(25,21,41,0.24)] [&::-webkit-slider-thumb]:transition-transform active:[&::-webkit-slider-thumb]:scale-110
        [&::-moz-range-track]:h-1.5 [&::-moz-range-track]:rounded-full [&::-moz-range-track]:[background:var(--sim-track)] [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-brand-violet-strong [&::-moz-range-thumb]:bg-surface-raised
        focus-visible:[&::-webkit-slider-thumb]:ring-4 focus-visible:[&::-webkit-slider-thumb]:ring-ring ${className}`}
      style={{ ['--sim-track' as string]: `linear-gradient(90deg, var(--visual-plum) 0%, var(--visual-rose) ${pct}%, var(--border-default) ${pct}%, var(--border-default) 100%)` }}
    />
  )
}
