/** A repeating band built from the stem, arm and "c" of the KusuConsult mark. */
export default function LogoPattern({ className }: { className?: string }) {
    return (
        <svg aria-hidden className={className} width="100%" height="100%">
            <defs>
                <pattern id="logo-pattern" width="320" height="160" patternUnits="userSpaceOnUse">
                    <rect width="320" height="160" className="fill-brand" />
                    <path d="M0 0H80V160L0 80Z" className="fill-ink" />
                    <path d="M80 0H128L240 160H192Z" className="fill-white" />
                    <path d="M320 0V44A36 36 0 1 0 320 116V160A80 80 0 1 1 320 0Z" fill="#0E4A52" />
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#logo-pattern)" />
        </svg>
    )
}
