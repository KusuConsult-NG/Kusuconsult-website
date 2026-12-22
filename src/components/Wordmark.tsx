import Image from 'next/image'

export default function Wordmark() {
    return (
        <span className="flex items-center gap-3 text-white">
            <Image
                src="/images/mark.png"
                alt=""
                width={36}
                height={36}
                className="rounded-control ring-1 ring-night-line"
                priority
            />
            <span className="text-lg font-semibold tracking-[-0.01em]">KusuConsult</span>
        </span>
    )
}
