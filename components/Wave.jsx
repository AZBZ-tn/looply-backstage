export default function Wave({ size = 30 }) {
  return (
    <svg width={size} height={size * 0.5} viewBox="0 0 200 100" fill="none" aria-hidden="true">
      <path d="M8 52 Q28 30 44 50 T78 22 Q92 6 104 30 T142 62 Q158 78 172 52"
        stroke="#F5921B" strokeWidth="16" strokeLinecap="round" fill="none" />
    </svg>
  );
}
