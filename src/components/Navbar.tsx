'use client';

import Event from '@/datas/event.json';
import gsap from 'gsap';
import { useLenis } from 'lenis/react';
import { Fragment, useEffect, useRef, useState } from 'react';

const NAV_ITEMS = [
    { id: 'about', label: 'About Event' },
    { id: 'benefits', label: 'Why Join' },
    { id: 'speakers', label: 'Valuable Speakers' },
    { id: 'mentors', label: 'Our Mentors' },
    ...(Event.showSchedule ? [{ id: 'schedule', label: 'Event Timeline' }] : []),
    { id: 'sponsor', label: 'Sponsors' },
    { id: 'faq', label: 'FAQ' },
];

const SOCIAL_LINKS = [
    { label: 'balistartup.com', href: Event.socials.website },
    { label: 'Instagram', href: Event.socials.instagram },
    { label: 'Facebook', href: Event.socials.facebook },
    { label: 'Youtube', href: Event.socials.youtube },
    { label: 'Tiktok', href: Event.socials.tiktok },
];

export default function Navbar({ scrollToSection }: { scrollToSection: (sectionId: string) => void }) {
    const [hidden, setHidden] = useState(false);
    const [lastScroll, setLastScroll] = useState(0);
    const [menuOpen, setMenuOpen] = useState(false);
    const lenis = useLenis();

    const menuRef = useRef<HTMLDivElement>(null);
    const menuLinksRef = useRef<HTMLDivElement>(null);
    const socialRef = useRef<HTMLDivElement>(null);
    const timelineRef = useRef<gsap.core.Timeline | null>(null);
    const imageRef = useRef<HTMLImageElement>(null);

    useEffect(() => {
        if (!lenis) return;
        if (menuOpen) return;

        const handleScroll = ({ scroll }: { scroll: number }) => {
            if (scroll > lastScroll && scroll > 100) {
                setHidden(true);
            } else {
                setHidden(false);
            }
            setLastScroll(scroll);
        };

        lenis.on('scroll', handleScroll);

        return () => {
            lenis.off('scroll', handleScroll);
        };
    }, [lenis, lastScroll, menuOpen]);

    // Initialize GSAP timeline
    useEffect(() => {
        timelineRef.current = gsap.timeline({ paused: true });

        if (!menuRef.current || !menuLinksRef.current) return;

        const menuOverlay = menuRef.current;
        const linksContainer = menuLinksRef.current;
        const links = linksContainer.querySelectorAll('button.alink');
        const image = imageRef.current;
        const social = socialRef.current;

        // Timeline sequence
        timelineRef.current
            // Step 1: Slide overlay from right to left
            .fromTo(menuOverlay, { x: '100%', opacity: 0 }, { x: '0%', opacity: 1, duration: 0.6, ease: 'power3.inOut' }, 0)
            // Step 2: Wait 300ms
            .to({}, { duration: 0.3 }, '+=0')
            // Step 3: Animate links one by one
            .fromTo(links, { opacity: 0, x: 20 }, { opacity: 1, x: 0, duration: 0.5, stagger: 0.1, ease: 'power2.out' }, '<+=0.3')
            // Step 4: Animate socials
            .fromTo(social, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, '<+=0.4')
            // Step 5: Animate image clippath
            .fromTo(image, { clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0% 0% 0% 0%)' }, '<+=0.001');
    }, []);

    const handleMenuToggle = () => {
        if (!timelineRef.current) return;

        if (menuOpen) {
            timelineRef.current.reverse();
            setTimeout(() => {
                setMenuOpen(false);
                setHidden(false);
            }, 2000);
        } else {
            timelineRef.current.play();
            setMenuOpen(true);
            setHidden(true);
        }
    };

    const hanlderNavigate = (sectionId: string) => {
        handleMenuToggle();
        scrollToSection(sectionId);
    };

    return (
        <>
            <nav
                className={`fixed top-0 left-0 z-50 flex w-full items-center justify-center transition-all duration-500 ${
                    hidden ? '-translate-y-[120%]' : 'translate-y-0'
                }`}
            >
                <div className="max-w-9xl w-full rounded-3xl px-6 py-5 sm:px-7 md:px-9">
                    <div className="flex flex-row items-center justify-between gap-4 rounded-md bg-gray-100/5 px-4 py-3 backdrop-blur-xs sm:rounded-lg sm:px-6 sm:py-4 md:rounded-xl">
                        <a href="/">
                            <img src="/assets/images/logo_bnw_full.webp" alt="Bali Startup Camp" className="h-9 sm:h-10 md:h-11" />
                        </a>

                        <button
                            onClick={handleMenuToggle}
                            aria-expanded={menuOpen}
                            className="flex cursor-pointer flex-row items-center justify-center gap-2 rounded-md bg-gray-100/5 px-5 py-3 backdrop-blur-xs transition-colors hover:bg-gray-100/10 sm:gap-3 sm:rounded-lg md:rounded-xl"
                        >
                            <p className="font-space custom-text text-sm text-white sm:text-base md:text-lg">Navigation</p>
                            <div className="flex flex-col items-center justify-center gap-[6px] sm:gap-2">
                                <span className="h-[2px] w-5 rounded-full bg-gray-100 sm:w-6 md:w-7"></span>
                                <span className="h-[2px] w-3 rounded-full bg-gray-100 sm:w-4 md:w-5"></span>
                                <span className="h-[2px] w-5 rounded-full bg-gray-100 sm:w-6 md:w-7"></span>
                            </div>
                        </button>
                    </div>
                </div>
            </nav>

            {/* MENU OVERLAY */}
            <div
                ref={menuRef}
                className="fixed top-0 right-0 z-40 hidden h-full w-full items-center justify-start gap-20 bg-black/70 backdrop-blur-md"
                style={{ display: menuOpen ? 'flex' : 'none', opacity: 0 }}
            >
                {/* IMAGE AREA  */}
                <div className="relative hidden h-full w-[20vw] min-w-[20vw] overflow-hidden md:flex xl:w-[480px] xl:min-w-[480px]">
                    <img src="/assets/images/navbar_img.webp" alt="" ref={imageRef} className="h-full w-full object-cover" />
                </div>

                {/* NAVIGATION LIST */}
                <div ref={menuLinksRef} className="flex w-full flex-col items-start justify-start gap-8 px-8 sm:gap-10 md:ps-0 md:pe-20 lg:gap-12">
                    {/* Hovering one link dims the rest; colour is used instead of opacity because GSAP owns the links' inline opacity. */}
                    <div className="group/nav flex flex-col items-start gap-5 sm:gap-7 lg:gap-9">
                        {NAV_ITEMS.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => hanlderNavigate(item.id)}
                                className="font-space alink group/link flex cursor-pointer items-center text-3xl font-medium text-white transition-colors duration-300 group-hover/nav:text-white/35 hover:!text-white focus-visible:!text-white focus-visible:outline-none sm:text-4xl md:text-5xl"
                            >
                                <span className="mr-0 h-[3px] w-0 rounded-full bg-[#224efe] transition-all duration-300 group-hover/link:mr-4 group-hover/link:w-8 group-focus-visible/link:mr-4 group-focus-visible/link:w-8 md:group-hover/link:mr-5 md:group-hover/link:w-12"></span>
                                {item.label}
                            </button>
                        ))}
                    </div>
                    <div ref={socialRef} className="hidden w-full flex-row items-center justify-between gap-3 sm:flex">
                        {SOCIAL_LINKS.map((social, index) => (
                            <Fragment key={social.label}>
                                {index > 0 && (
                                    <span className={`font-space text-xl font-medium text-white/40 ${index === 1 ? 'hidden md:flex' : ''}`}>|</span>
                                )}
                                <a
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`font-space relative text-xl font-medium text-white transition-colors duration-300 after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-[#224efe] after:transition-all after:duration-300 hover:text-[#7d98ff] hover:after:w-full focus-visible:text-[#7d98ff] focus-visible:outline-none focus-visible:after:w-full ${index === 0 ? 'hidden md:flex' : ''}`}
                                >
                                    {social.label}
                                </a>
                            </Fragment>
                        ))}
                    </div>
                </div>

                {/* TRIGGER CLOSE */}
                <button
                    onClick={handleMenuToggle}
                    aria-label="Tutup menu"
                    className="absolute top-8 right-12 cursor-pointer text-3xl text-white transition duration-300 hover:rotate-90 hover:text-[#7d98ff] sm:text-4xl md:text-5xl"
                >
                    X
                </button>
            </div>
        </>
    );
}
