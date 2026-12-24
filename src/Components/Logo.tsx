// Kryda logo drawn as inline SVG so it uses the navbar theme colours from index.css:
// background = --nav-bg, artwork = --nav-text (facets use opacity for depth).
function Logo({ className = "" }: { className?: string }) {
    return (
        <svg viewBox="0 0 512 512" role="img" aria-label="Kryda Studio" className={className}>
            <circle cx="256" cy="256" r="254" fill="var(--nav-bg)" />
            <g fill="var(--nav-text)">
                <g transform="translate(256 256) scale(0.69) translate(-635 -365)">
                    {/* swoosh */}
                    <path d="M505 305 C430 340 430 392 545 388 C650 384 745 300 800 205 C740 280 650 360 560 372 C468 384 455 345 505 305 Z" />
                    <path
                        fill="none"
                        stroke="var(--nav-text)"
                        strokeWidth="5"
                        strokeLinecap="round"
                        d="M485 320 C440 350 455 372 520 372 C610 370 700 320 770 240"
                    />
                    <path d="M762 186 L838 152 L828 228 L806 204 Z" />

                    {/* stem shard */}
                    <path opacity="0.85" d="M553 163 L612 140 L598 250 L553 298 Z" />
                    <path opacity="0.65" d="M553 298 L598 250 L648 352 Z" />

                    {/* upper blade */}
                    <path d="M596 258 L668 124 L762 60 L690 130 Z" />
                    <path opacity="0.6" d="M596 258 L690 130 L762 60 L708 142 L640 236 Z" />

                    {/* lower chevron */}
                    <path opacity="0.9" d="M616 250 L714 186 L672 258 Z" />
                    <path opacity="0.5" d="M616 250 L672 258 L724 414 L652 318 Z" />
                    <path opacity="0.72" d="M672 258 L714 186 L700 262 L724 414 Z" />
                </g>
                <text
                    x="256"
                    y="400"
                    textAnchor="middle"
                    textLength="360"
                    lengthAdjust="spacingAndGlyphs"
                    fontFamily="'Arial Black', Impact, 'Segoe UI', sans-serif"
                    fontSize="92"
                    fontWeight="900"
                    fontStyle="italic"
                >
                    KRYDA
                </text>
            </g>
        </svg>
    );
}

export default Logo;
