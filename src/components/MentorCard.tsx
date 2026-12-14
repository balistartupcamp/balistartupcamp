import type { PersonProps } from '@/types';

export default function MentorCard({ name, role, image, link }: PersonProps) {
    const announced = name !== '';

    return (
        <div className="group relative flex aspect-[4/5] w-full items-end justify-start overflow-hidden rounded-lg bg-gray-900">
            {/* CARD IMAGE */}
            <div className="relative h-full w-full overflow-hidden">
                <img
                    src={image || '/assets/nmj/placeholder-nmj.webp'}
                    alt={announced ? name : ''}
                    loading="lazy"
                    className="h-full w-full object-cover grayscale transition duration-500 group-hover:scale-105"
                />
            </div>
            {/* CARD TITLE */}
            <div className="absolute bottom-0 left-0 flex w-full flex-col items-start justify-start gap-1 bg-linear-to-t from-black/70 to-transparent px-6 py-8 sm:px-7 sm:py-9 md:px-8 md:py-10">
                {!announced && (
                    <span className="font-space mb-2 rounded-full border border-white/20 px-3 py-1 text-xs text-white/70">Segera Diumumkan</span>
                )}
                <h3 className="font-space text-xl font-medium text-white md:text-2xl">{announced ? name : 'Special Guest'}</h3>
                {link ? (
                    <a
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-space flex items-start gap-2 text-sm text-white opacity-60 transition hover:opacity-100 sm:text-base md:text-lg"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                            aria-hidden="true"
                            className="mt-0.5 w-5 shrink-0"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244"
                            />
                        </svg>
                        {role}
                    </a>
                ) : (
                    <p className="font-space text-sm text-white opacity-60 sm:text-base md:text-lg">{role}</p>
                )}
            </div>
        </div>
    );
}
