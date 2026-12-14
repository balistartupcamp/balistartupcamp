import type { SponsorProps } from '@/types';

export default function SponsorItem({ name, logo, url }: SponsorProps) {
    return (
        <a
            href={url || undefined}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-32 w-full flex-col items-center justify-center gap-4 rounded-sm border border-white/10 px-4 py-8 transition hover:border-white/30 sm:rounded-md md:rounded-lg"
        >
            <img src={logo} alt={name} loading="lazy" className="h-full w-full object-contain" />
        </a>
    );
}
