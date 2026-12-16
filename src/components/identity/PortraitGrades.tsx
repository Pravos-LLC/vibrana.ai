// Individual sRGB curves keep shadow detail and mix the original color back in.
export function PortraitGrades() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute pointer-events-none">
      <defs>
        <filter id="portrait-john" colorInterpolationFilters="sRGB">
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncR type="table" tableValues="0.0510 0.2039 0.3569 0.5255 0.7020 0.8510 1.0000" />
            <feFuncG type="table" tableValues="0.0431 0.1765 0.3176 0.4588 0.6078 0.7765 0.9647" />
            <feFuncB type="table" tableValues="0.1059 0.3020 0.4863 0.6863 0.8431 0.9176 0.8941" />
          </feComponentTransfer>
          <feComposite in2="SourceGraphic" operator="arithmetic" k2="0.6700" k3="0.3300" />
        </filter>
        <filter id="portrait-fatma" colorInterpolationFilters="sRGB">
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncR type="table" tableValues="0.0627 0.2157 0.4588 0.7294 0.9333 1.0000 1.0000" />
            <feFuncG type="table" tableValues="0.0471 0.1451 0.2510 0.3882 0.5647 0.7529 0.9569" />
            <feFuncB type="table" tableValues="0.1098 0.2118 0.2824 0.3333 0.4471 0.6039 0.8588" />
          </feComponentTransfer>
          <feComposite in2="SourceGraphic" operator="arithmetic" k2="0.8300" k3="0.1700" />
        </filter>
        <filter id="portrait-chetan" colorInterpolationFilters="sRGB">
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncR type="table" tableValues="0.0627 0.2314 0.4235 0.6275 0.8549 0.9725 1.0000" />
            <feFuncG type="table" tableValues="0.0588 0.2000 0.3490 0.5059 0.6784 0.8431 0.9647" />
            <feFuncB type="table" tableValues="0.0980 0.1804 0.2667 0.3373 0.4196 0.6039 0.8706" />
          </feComponentTransfer>
          <feComposite in2="SourceGraphic" operator="arithmetic" k2="0.5200" k3="0.4800" />
        </filter>
        <filter id="portrait-abe" colorInterpolationFilters="sRGB">
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncR type="table" tableValues="0.0471 0.1412 0.2667 0.4078 0.6157 0.8078 1.0000" />
            <feFuncG type="table" tableValues="0.0627 0.1843 0.3412 0.5294 0.7569 0.8784 0.9647" />
            <feFuncB type="table" tableValues="0.1255 0.2745 0.4588 0.7216 0.9294 0.9686 0.8941" />
          </feComponentTransfer>
          <feComposite in2="SourceGraphic" operator="arithmetic" k2="0.8000" k3="0.2000" />
        </filter>
        <filter id="portrait-stephan" colorInterpolationFilters="sRGB">
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncR type="table" tableValues="0.0667 0.2314 0.4588 0.6667 0.8627 0.9412 1.0000" />
            <feFuncG type="table" tableValues="0.0549 0.1882 0.3294 0.4706 0.6039 0.7882 0.9569" />
            <feFuncB type="table" tableValues="0.1020 0.2706 0.4196 0.5725 0.7020 0.8353 0.8902" />
          </feComponentTransfer>
          <feComposite in2="SourceGraphic" operator="arithmetic" k2="0.5400" k3="0.4600" />
        </filter>
        {/* Only saturated cool accents in the two legacy title films. Keep neutral UI and warm skin intact. */}
        <filter id="reel-accents" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feColorMatrix in="SourceGraphic" result="cool" type="matrix" values="
            0 0 0 0 1
            0 0 0 0 1
            0 0 0 0 1
            -5 1 4 0 -0.42" />
          <feColorMatrix in="SourceGraphic" result="titles" type="matrix" values="
            0.05 0 0.95 0 0
            0.3 0.7 0 0 0
            0.35 0 0.65 0 0
            0 0 0 1 0" />
          <feComposite in="titles" in2="cool" operator="in" />
          <feComposite in2="SourceGraphic" operator="over" />
        </filter>
      </defs>
    </svg>
  )
}
