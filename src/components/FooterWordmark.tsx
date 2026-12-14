// Rendered as live text (Space Grotesk is loaded globally) instead of outlined paths, so the edition year follows event.json.
export default function FooterWordmark({ text }: { text: string }) {
    return (
        <svg viewBox="0 0 1527 262" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full" role="img" aria-label={text}>
            <defs>
                <filter
                    id="wordmark-blur"
                    x="-23.4346"
                    y="-96.8022"
                    width="1569.9"
                    height="501.214"
                    filterUnits="userSpaceOnUse"
                    colorInterpolationFilters="sRGB"
                >
                    <feGaussianBlur stdDeviation="51.3542" />
                </filter>
                <linearGradient id="wordmark-fill" x1="763.396" y1="0" x2="763.396" y2="294.656" gradientUnits="userSpaceOnUse">
                    <stop stopColor="white" />
                    <stop offset="0.832894" stopColor="#070708" />
                </linearGradient>
                <linearGradient id="wordmark-mask-fill" x1="763.184" y1="23.6211" x2="763.184" y2="381.817" gradientUnits="userSpaceOnUse">
                    <stop stopColor="white" stopOpacity="0.1" />
                    <stop offset="0.403955" stopColor="white" stopOpacity="0.38" />
                    <stop offset="0.736004" stopColor="white" />
                </linearGradient>
                <radialGradient
                    id="wordmark-glow"
                    cx="0"
                    cy="0"
                    r="1"
                    gradientUnits="userSpaceOnUse"
                    gradientTransform="translate(761.515 153.806) scale(682.241 147.9)"
                >
                    <stop stopColor="#1A48FE" />
                    <stop offset="1" stopColor="#751AFE" />
                </radialGradient>
                <mask id="wordmark-mask" style={{ maskType: 'alpha' }} maskUnits="userSpaceOnUse" x="12" y="23" width="1503" height="359">
                    <rect x="12" y="23.6211" width="1502.37" height="358.196" fill="url(#wordmark-mask-fill)" />
                </mask>
                <clipPath id="wordmark-clip">
                    <rect width="1527" height="262" />
                </clipPath>
            </defs>
            <g clipPath="url(#wordmark-clip)">
                <rect width="1527" height="262" fill="#070708" />
                <text
                    x="763.5"
                    y="295"
                    textAnchor="middle"
                    textLength="1360"
                    lengthAdjust="spacingAndGlyphs"
                    fill="url(#wordmark-fill)"
                    className="font-space"
                    fontSize="299"
                    fontWeight="700"
                >
                    {text}
                </text>
                <g mask="url(#wordmark-mask)">
                    <path
                        filter="url(#wordmark-blur)"
                        d="M375.586 101.102C345.532 172.052 165.522 202.88 79.2739 209.426V301.707H1443.76V239.587C1443.76 191.714 1345.69 115.348 1258.03 76.2028C1170.38 37.0572 1059.79 127.67 961.872 163.221C863.957 198.773 748.993 81.5935 650.926 30.1267C552.86 -21.34 413.153 12.415 375.586 101.102Z"
                        fill="url(#wordmark-glow)"
                    />
                </g>
            </g>
        </svg>
    );
}
