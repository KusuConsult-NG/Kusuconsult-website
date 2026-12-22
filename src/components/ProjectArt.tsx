import type { ReactNode } from 'react'

const ink = '#0D161D'
const white = '#FFFFFF'
const blue = '#1BA6E8'
const teal = '#52A5AD'
const pine = '#0E4A52'
const clay = '#E4572E'
const sky = '#CDE9F7'

/** Flat illustrations, one per project. */
const art: Record<string, { viewBox: string; drawing: ReactNode }> = {
    'plateau-contact-centre': {
        viewBox: '0 0 720 520',
        drawing: (
            <>
                {/* Handset */}
                <g transform="rotate(-38 360 270)">
                    <path
                        d="M120 250C120 160 230 130 360 130S600 160 600 250V300C600 318 588 328 572 328H492C474 328 464 318 464 300V262C464 240 420 232 360 232S256 240 256 262V300C256 318 246 328 228 328H148C132 328 120 318 120 300Z"
                        fill={ink}
                    />
                    <path
                        d="M120 250C120 160 230 130 360 130S600 160 600 250C590 190 480 162 360 162S130 190 120 250Z"
                        fill="#2A3D4A"
                    />
                    <path d="M136 328H240V344C240 352 234 358 226 358H150C142 358 136 352 136 344Z" fill={teal} />
                    <path d="M480 328H584V344C584 352 578 358 570 358H494C486 358 480 352 480 344Z" fill={teal} />
                </g>
                {/* One greeting in each language the service speaks */}
                <g fontSize="30" fontWeight="600">
                    <path d="M56 56H288A12 12 0 0 1 300 68V128A12 12 0 0 1 288 140H110L76 172V140H56A12 12 0 0 1 44 128V68A12 12 0 0 1 56 56Z" fill={white} />
                    <text x="70" y="109" fill={ink}>
                        Good morning
                    </text>
                    <path d="M476 60H652A12 12 0 0 1 664 72V132A12 12 0 0 1 652 144H632V176L598 144H476A12 12 0 0 1 464 132V72A12 12 0 0 1 476 60Z" fill={clay} />
                    <text x="494" y="113" fill={ink}>
                        Ina kwana
                    </text>
                    <path d="M432 374H664A12 12 0 0 1 676 386V446A12 12 0 0 1 664 458H488L454 490V458H432A12 12 0 0 1 420 446V386A12 12 0 0 1 432 374Z" fill={sky} />
                    <text x="446" y="427" fill={ink}>
                        How you dey?
                    </text>
                </g>
            </>
        ),
    },
    'plaschema-helpline': {
        viewBox: '0 0 560 360',
        drawing: (
            <>
                {/* Oversized medical cross behind a membership card */}
                <path d="M330 -40H470V80H590V220H470V340H330V220H210V80H330Z" fill={teal} />
                <g transform="rotate(-9 270 200)">
                    <rect x="106" y="112" width="340" height="212" rx="16" fill="#083239" />
                    <rect x="96" y="100" width="340" height="212" rx="16" fill={white} />
                    <path d="M96 116A16 16 0 0 1 112 100H420A16 16 0 0 1 436 116V148H96Z" fill={clay} />
                    <rect x="120" y="172" width="92" height="112" rx="6" fill={sky} />
                    <circle cx="166" cy="214" r="22" fill={ink} />
                    <path d="M128 284C128 256 144 244 166 244S204 256 204 284Z" fill={ink} />
                    <path d="M236 180H396V194H236ZM236 212H360V222H236ZM236 236H378V246H236Z" fill="#B9C6CE" />
                    <path d="M384 260H398V272H410V286H398V298H384V286H372V272H384Z" fill={clay} />
                </g>
            </>
        ),
    },
    gonana: {
        viewBox: '0 0 560 360',
        drawing: (
            <>
                <circle cx="430" cy="90" r="130" fill="#F0764F" />
                {/* Tomatoes and peppers in a market crate */}
                <g>
                    <circle cx="176" cy="178" r="54" fill="#A92E12" />
                    <circle cx="280" cy="156" r="62" fill="#F6C244" />
                    <circle cx="384" cy="180" r="54" fill="#A92E12" />
                    <path d="M280 94C284 70 300 58 320 56C318 78 304 92 280 94ZM280 94C270 74 254 68 238 70C244 88 258 98 280 94Z" fill={pine} />
                    <path d="M176 124L166 106L180 114L192 102L190 120ZM384 126L374 108L388 116L400 104L398 122Z" fill={pine} />
                    <path d="M216 214C196 174 216 128 236 112C250 146 258 184 244 220ZM330 220C318 184 326 150 342 116C362 140 372 180 352 218Z" fill={teal} />
                </g>
                <path d="M90 206H470L446 360H114Z" fill={ink} />
                <path d="M90 206H470L465 238H95ZM100 262H460L455 294H105ZM109 318H451L446 350H114Z" fill="#2B3F4C" />
            </>
        ),
    },
    'easy-sales-export': {
        viewBox: '0 0 400 260',
        drawing: (
            <>
                <path d="M0 212H400V260H0Z" fill={blue} />
                <path d="M34 158H372L340 222H66Z" fill={ink} />
                <path d="M34 158H372L366 170H40Z" fill={clay} />
                <path d="M66 106H138V156H66ZM214 106H286V156H214ZM142 54H210V104H142Z" fill={teal} />
                <path d="M142 106H210V156H142ZM66 54H138V104H66Z" fill={blue} />
                <path d="M214 54H286V104H214Z" fill={clay} />
                <path d="M80 62V96M94 62V96M108 62V96M122 62V96M80 114V148M94 114V148M108 114V148M122 114V148M158 62V96M172 62V96M186 62V96M158 114V148M172 114V148M186 114V148M230 62V96M244 62V96M258 62V96M272 62V96M230 114V148M244 114V148M258 114V148M272 114V148" stroke={ink} strokeOpacity=".28" strokeWidth="4" />
                <path d="M300 78H346V156H300Z" fill={white} />
                <path d="M308 90H338V104H308Z" fill={ink} />
            </>
        ),
    },
    gatekipa: {
        viewBox: '0 0 400 260',
        drawing: (
            <>
                <path d="M96 260V132A104 104 0 0 1 304 132V260Z" fill={ink} />
                <path d="M200 260V44A88 88 0 0 1 288 132V260Z" fill={sky} />
                <path d="M200 260V44L262 82V260Z" fill={clay} />
                <circle cx="246" cy="172" r="7" fill={white} />
                <path d="M124 128V260M148 88V260M172 68V260" stroke={teal} strokeWidth="8" />
                <path d="M96 176H200" stroke={teal} strokeWidth="8" />
            </>
        ),
    },
    plateaueye: {
        viewBox: '0 0 400 260',
        drawing: (
            <>
                <path d="M0 260V206L70 170L128 196L212 150L300 200L352 176L400 204V260Z" fill="#083239" />
                <path d="M36 122C84 58 138 30 200 30S316 58 364 122C316 186 262 214 200 214S84 186 36 122Z" fill={white} />
                <circle cx="200" cy="122" r="76" fill={blue} />
                <path d="M200 66A42 42 0 0 1 242 108C242 138 200 184 200 184S158 138 158 108A42 42 0 0 1 200 66Z" fill={ink} />
                <circle cx="200" cy="108" r="16" fill={white} />
            </>
        ),
    },
    doer: {
        viewBox: '0 0 400 260',
        drawing: (
            <>
                <circle cx="256" cy="92" r="66" fill={teal} />
                <circle cx="256" cy="92" r="46" fill={sky} />
                <path d="M256 60L284 92L256 124L228 92Z" fill={ink} />
                <path d="M76 100H310A18 18 0 0 1 328 118V230A18 18 0 0 1 310 248H94A18 18 0 0 1 76 230Z" fill={blue} />
                <path d="M76 100A18 18 0 0 1 94 82H176L160 100Z" fill="#0F7FB6" />
                <path d="M252 152H340V200H252A24 24 0 0 1 252 152Z" fill={white} />
                <circle cx="258" cy="176" r="10" fill={clay} />
            </>
        ),
    },
}

type Props = {
    slug: string
    className?: string
    /** `slice` crops the drawing to fill its box; `meet` shows all of it. */
    fit?: 'slice' | 'meet'
}

export default function ProjectArt({ slug, className, fit = 'slice' }: Props) {
    const { viewBox, drawing } = art[slug]
    return (
        <svg viewBox={viewBox} preserveAspectRatio={`xMidYMid ${fit}`} aria-hidden className={className}>
            {drawing}
        </svg>
    )
}
