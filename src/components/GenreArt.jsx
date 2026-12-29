// Small, two-ink illustrations. All three use the paper colour of their tile.
function Landscape() {
  return (
    <svg viewBox="0 0 580 320" preserveAspectRatio="xMaxYMax slice">
      <defs>
        <pattern id="field" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
          <path d="M0 0V5" stroke="currentColor" strokeWidth="1.6" />
        </pattern>
        <path id="cypress" d="M0 0C-17 -16 -4 -98 0 -111C4 -87 17 -17 2 0V13H-1Z" />
      </defs>
      <circle cx="431" cy="118" r="67" fill="var(--rs-color-primary)" />
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M288 93q9 -2 15 5q5 -10 17 -11M320 70q7 0 10 5q6 -8 13 -8M316 115q7 -1 10 3q3 -6 10 -7"/>
        <path d="M0 228Q81 178 173 202T353 165Q423 122 508 143L580 118V320H0Z" fill="var(--paper)" />
        <path d="M0 222Q78 196 170 209T351 179Q456 123 580 163V320H0Z" fill="url(#field)" />
        <path d="M0 258Q118 204 239 223T430 192Q526 157 580 165V320H0Z" fill="var(--paper)" />
      </g>
      <g fill="currentColor">
        <use href="#cypress" transform="translate(519 177) scale(.84)" />
        <use href="#cypress" transform="translate(537 176) scale(.65)" />
        <use href="#cypress" transform="translate(364 207) scale(.42)" />
        <use href="#cypress" transform="translate(377 202) scale(.57)" />
        <path d="M396 198v-26l16 -14h45l14 14v21Z" />
        <path d="M398 198v-25l14 -12 13 12v25Z" fill="var(--paper)" />
        <path d="M409 196v-14h6v14M449 161v-10h6v13" />
        <path d="M0 278Q149 201 287 241Q450 172 580 173V320H0Z" />
      </g>
      <g stroke="var(--paper)" fill="none" strokeWidth="1.2">
        {Array.from({ length: 15 }, (_, i) => (
          <path key={i} d={`M-12 ${286+i*6}Q144 ${208+i*3} 296 ${253+i*5} Q472 ${177+i*5} 591 ${181+i*10}`} />
        ))}
        <path d="M401 197q-93 36 -2 43t-35 85h51q106 -91 -13 -91t-1 -37" fill="var(--paper)" />
      </g>
    </svg>
  );
}

function Orbit() {
  return (
    <svg viewBox="0 0 240 170" fill="none" stroke="currentColor">
      <g transform="rotate(-24 126 86)">
        <circle cx="126" cy="86" r="53" fill="var(--rs-color-primary)" stroke="none" />
        <g stroke="var(--paper)" strokeWidth="1.4">
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} d={`M${126-Math.sqrt(53**2-(i*8-45)**2)} ${41+i*8} q35 13 ${2*Math.sqrt(53**2-(i*8-45)**2)} 0`} />
          ))}
        </g>
        <path d="M73 73C-70 95 317 108 179 73" strokeWidth="5" />
        <path d="M80 65C-110 103 367 117 173 65M78 68C-85 100 347 112 175 68"/>
      </g>
      <circle cx="53" cy="31" r="7" />
      <path d="M35 50v18m-9 -9h18M191 126v28m-14 -14h28M219 100v10m-5 -5h10" />
    </svg>
  );
}

function Arcade() {
  return (
    <svg viewBox="0 0 240 170" fill="currentColor">
      <circle cx="133" cy="87" r="32" fill="var(--rs-color-primary)" />
      {[0, 1, 2].map(i => (
        <g key={i} transform={`translate(${i*75+7} ${(2-i)*21})`}>
          <path d="M0 34L78 12V165H63V70C63 19 13 33 13 81V165H0Z" fill="var(--paper)" stroke="currentColor" strokeWidth="2" />
          <path d="M0 34L78 12V25L0 46ZM11 73Q14 36 39 39Q18 42 16 75V165H11ZM62 63h16v101H62Z" />
          <path d="M-2 75h20v5H-2ZM-3 32l82 -23v4L-3 36Z" />
          <path d="M4 84v74M8 84v74" stroke="currentColor" />
        </g>
      ))}
      <path d="M0 163H240V170H0Z" />
    </svg>
  );
}

const art = { fiction: Landscape, science: Orbit, philosophy: Arcade };

export default function GenreArt({ slug }) {
  const Illustration = art[slug];
  return <span className="genre-art" aria-hidden="true"><Illustration /></span>;
}
