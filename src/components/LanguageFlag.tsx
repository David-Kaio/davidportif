export default function LanguageFlag({ country }: { country: "BR" | "US" }) {
  return country === "BR" ? (
    <svg viewBox="0 0 30 21" aria-hidden="true" focusable="false">
      <rect width="30" height="21" fill="#169b45"/>
      <path d="M15 2.2 27.5 10.5 15 18.8 2.5 10.5Z" fill="#ffdf00"/>
      <circle cx="15" cy="10.5" r="4.7" fill="#173e9c"/>
      <path d="M10.7 9.1c3.1-.4 6.1.6 8.6 2.3" fill="none" stroke="#fff" strokeWidth="1"/>
      <g fill="#fff"><circle cx="13" cy="12" r=".35"/><circle cx="15.5" cy="13" r=".35"/><circle cx="17" cy="12.1" r=".3"/></g>
    </svg>
  ) : (
    <svg viewBox="0 0 30 21" aria-hidden="true" focusable="false">
      <rect width="30" height="21" fill="#fff"/>
      <path d="M0 .8h30M0 4h30M0 7.2h30M0 10.4h30M0 13.6h30M0 16.8h30M0 20h30" stroke="#b22234" strokeWidth="1.6"/>
      <rect width="13" height="11.3" fill="#254477"/>
      <g fill="#fff">{[0,1,2,3].map(row => [0,1,2,3,4].map(col =>
        <circle key={`${row}-${col}`} cx={1.5 + col * 2.5} cy={1.5 + row * 2.7} r=".55"/>
      ))}</g>
    </svg>
  );
}
