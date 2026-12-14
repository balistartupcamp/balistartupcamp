import Button from '@/components/Button';
import FooterWordmark from '@/components/FooterWordmark';
import MentorCard from '@/components/MentorCard';
import Navbar from '@/components/Navbar';
import ScheduleTable from '@/components/schedule/ScheduleTable';
import ScheduleTableHead from '@/components/schedule/ScheduleTableHead';
import ScheduleTableItem from '@/components/schedule/ScheduleTableItem';
import SponsorItem from '@/components/SponsorItem';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import BenefitDatas from '@/datas/benefits.json';
import Event from '@/datas/event.json';
import FAQDatas from '@/datas/faq.json';
import PeopleDatas from '@/datas/people.json';
import RundownDatas from '@/datas/rundown.json';
import { sponsorHref, whatsappLink } from '@/lib/event';
import type { PersonProps, SponsorProps } from '@/types';
import { AcademicCapIcon, BookOpenIcon, CalendarIcon, MapPinIcon, TrophyIcon, UserGroupIcon } from '@heroicons/react/24/outline';
import { ReactLenis } from 'lenis/react';
import { FacebookIcon, InstagramIcon, YoutubeIcon } from 'lucide-react';
import { useRef } from 'react';

const BENEFIT_ICONS = [AcademicCapIcon, BookOpenIcon, UserGroupIcon, TrophyIcon];
const GALLERY_IMAGES = [1, 2, 3, 4, 5, 6, 7, 1, 2, 3];
const sponsors: SponsorProps[] = PeopleDatas.sponsors;
const mediaPartners: SponsorProps[] = PeopleDatas.mediaPartners;
const hasPartners = sponsors.length > 0 || mediaPartners.length > 0;

// Until the line-up is final (event.json "announcePeople"), every card stays a "Segera Diumumkan" placeholder.
const lineup = (people: PersonProps[], label: string): PersonProps[] =>
    Event.announcePeople ? people : people.map(() => ({ name: '', role: label, image: '', link: '' }));
const speakers = lineup(PeopleDatas.speakers, 'Narasumber');
const mentors = lineup(PeopleDatas.mentors, 'Mentor');
const judges = lineup(PeopleDatas.judges, 'Juri');
const sharingSession = lineup(PeopleDatas.sharingSession, 'Sharing Session');

export default function WelcomePage() {
    const homeSection = useRef<HTMLDivElement>(null);
    const aboutSection = useRef<HTMLDivElement>(null);
    const benefitsSection = useRef<HTMLDivElement>(null);
    const speakersSection = useRef<HTMLDivElement>(null);
    const mentorSection = useRef<HTMLDivElement>(null);
    const scheduleSection = useRef<HTMLDivElement>(null);
    const sponsorSection = useRef<HTMLDivElement>(null);
    const faqSection = useRef<HTMLDivElement>(null);
    const ctaSection = useRef<HTMLDivElement>(null);

    const scrollToSection = (sectionId: string) => {
        const sectionRef = {
            home: homeSection,
            about: aboutSection,
            benefits: benefitsSection,
            speakers: speakersSection,
            mentors: mentorSection,
            schedule: scheduleSection,
            sponsor: sponsorSection,
            faq: faqSection,
            cta: ctaSection,
        }[sectionId];
        if (sectionRef && sectionRef.current) {
            sectionRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <ReactLenis root>
            <main className="flex w-full flex-col items-center justify-center bg-[#070708]">
                {/* NAVBAR */}
                <Navbar scrollToSection={scrollToSection} />
                {/* NAVBAR */}

                {/* HERO SECTION */}
                <section ref={homeSection} className="relative flex h-screen w-full items-center justify-center">
                    {/* BACKGROUND HERO */}
                    <div className="absolute top-0 left-0 flex h-full w-full items-center justify-center overflow-hidden">
                        <img src="/assets/images/hero-image.webp" alt="hero image bali startup camp 2026" className="h-full w-full object-cover" />
                        <div className="absolute top-0 left-0 h-full w-full bg-linear-to-b from-black/30 to-black/90"></div>
                    </div>
                    {/* BACKGROUND HERO */}
                    {/* CONTENT HERO */}
                    <div className="max-w-9xl relative z-10 flex h-full w-full flex-row items-end px-6 py-14 sm:px-12 sm:py-20 md:px-16 md:py-24">
                        <div className="flex w-full flex-col items-start justify-between gap-6 sm:gap-7 md:flex-row md:items-end md:gap-8">
                            {/* TITLE HERO */}
                            <div className="flex flex-col items-start justify-start gap-3 sm:gap-4 md:gap-5">
                                <div className="mb-2 flex flex-col items-start justify-start gap-3">
                                    {/* EVENT'S LOCATION */}
                                    <div className="font-space flex flex-row items-center justify-start gap-1 text-xs font-medium text-white sm:gap-3 sm:text-base md:text-lg">
                                        <MapPinIcon className="h-4 sm:h-5 md:h-6" />
                                        {Event.venue}
                                    </div>
                                    {/* EVENT'S LOCATION */}
                                    {/* EVENT'S DATE */}
                                    <div className="font-space flex flex-row items-center justify-start gap-1 text-xs font-medium text-white sm:gap-3 sm:text-base md:text-lg">
                                        <CalendarIcon className="h-4 sm:h-5 md:h-6" />
                                        {Event.date}
                                    </div>
                                    {/* EVENT'S DATE */}
                                </div>
                                <h1 className="font-space text-3xl font-bold text-white sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl">
                                    Bali Startup <br /> Camp 2026
                                </h1>
                                <p className="font-space max-w-xl text-sm text-white opacity-80 sm:text-base md:text-lg">
                                    Ideas to Reality: wujudkan ide startupmu jadi prototipe nyata dalam 3 hari workshop, mentoring & pitching di Bali.
                                </p>
                            </div>
                            {/* TITLE HERO */}

                            {/* ACTION HERO */}
                            <div className="flex flex-col items-start justify-start gap-7">
                                <Button>Daftar Sekarang</Button>
                                <div className="hidden flex-row items-center justify-start gap-3 md:flex">
                                    <img src="/assets/images/hero-person.webp" alt="" className="h-10" />
                                    <p className="font-space text-sm text-white opacity-80 sm:text-base md:text-lg">{Event.teamSize}</p>
                                </div>
                            </div>
                            {/* ACTION HERO */}
                        </div>
                    </div>
                    {/* CONTENT HERO */}
                </section>
                {/* HERO SECTION */}

                {/* ABOUT SECTION */}
                <section ref={aboutSection} className="relative flex flex-col items-center justify-center">
                    <div className="max-w-9xl flex w-full flex-col items-center justify-start gap-2 px-6 py-10 sm:gap-3 sm:px-12 sm:py-16 md:gap-4 md:px-16 md:py-24">
                        <p className="font-space text-xs text-white opacity-70 sm:text-sm md:text-base">About</p>
                        <h2 className="font-space mb-3 max-w-[768px] text-center text-3xl font-bold text-white sm:text-4xl md:text-5xl">
                            The Beginning of Every <span className="text-gray-200 underline">Great Startup</span> Story
                        </h2>
                        <p className="font-space max-w-[768px] text-center text-sm text-white opacity-80 sm:text-base md:text-lg">
                            Bali Startup Camp menyatukan mahasiswa kreatif untuk merancang ide startup dan berkolaborasi dalam tim. Sebuah pengalaman
                            intens yang membuka peluang dan membentuk masa depan inovasi.
                        </p>

                        {/* VIDEO */}
                        <div className="mt-4 flex aspect-[21/11] w-full max-w-4xl items-center justify-center overflow-hidden rounded-sm bg-white sm:mt-6 sm:rounded-md md:mt-8 md:rounded-lg">
                            <video className="w-full" autoPlay muted loop playsInline>
                                <source src="/assets/videos/rewind_video_2025.mp4" />
                            </video>
                        </div>
                        <p className="font-space mt-3 text-center text-xs text-white italic opacity-40 sm:text-sm md:text-base">
                            Video berdasarkan event Bali Startup Camp sebelumnya
                        </p>
                    </div>
                </section>
                {/* ABOUT SECTION */}

                {/* BENEFITS SECTION */}
                <section ref={benefitsSection} className="relative flex w-full flex-col items-center justify-center">
                    <div className="max-w-9xl flex w-full flex-col items-center justify-start gap-4 px-6 py-10 sm:px-12 sm:py-16 md:px-16 md:py-24">
                        <p className="font-space text-xs text-white opacity-70 sm:text-sm md:text-base">Why Join</p>
                        <h2 className="font-space mb-3 max-w-[768px] text-center text-3xl font-bold text-white sm:text-4xl md:text-5xl">
                            What You Take Home After <span className="text-gray-200 underline">Three Days</span>
                        </h2>
                        <div className="mt-6 grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            {BenefitDatas.map((benefit, index) => {
                                const Icon = BENEFIT_ICONS[index % BENEFIT_ICONS.length];
                                return (
                                    <div
                                        key={benefit.title}
                                        className="flex flex-col items-start gap-4 rounded-md border border-white/10 bg-white/[0.02] p-6 transition hover:border-white/25 sm:rounded-lg md:rounded-xl md:p-8"
                                    >
                                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#1B46F5] text-white">
                                            <Icon className="h-6 w-6" />
                                        </div>
                                        <h3 className="font-space text-xl font-medium text-white md:text-2xl">{benefit.title}</h3>
                                        <p className="font-space text-sm text-white opacity-60 sm:text-base">{benefit.description}</p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>
                {/* BENEFITS SECTION */}

                {/* SPEAKERS */}
                <section ref={speakersSection} className="relative flex w-full flex-col items-center justify-center">
                    <div className="max-w-9xl flex w-full flex-col items-center justify-start gap-4 px-6 py-10 sm:px-12 sm:py-16 md:px-16 md:py-24">
                        {/* HEAD SECTION */}
                        <div className="flex w-full flex-col items-start justify-between gap-6 md:flex-row md:items-end">
                            <div className="flex max-w-[768px] flex-col items-start justify-start gap-4">
                                <p className="font-space text-xs text-white opacity-70 sm:text-sm md:text-base">Our Speakers</p>
                                <h2 className="font-space mb-3 text-3xl font-bold text-white sm:text-4xl md:text-5xl">
                                    Expert Speakers Sharing <span className="text-gray-200 underline">Real World Wisdom</span>
                                </h2>
                            </div>
                            <Button>Daftar Sekarang</Button>
                        </div>
                        {/* MENTOR LIST */}
                        <div className="mt-6 grid w-full grid-cols-1 items-stretch gap-4 sm:grid-cols-2 md:grid-cols-3">
                            {speakers.map((speaker, index) => (
                                <MentorCard key={index} {...speaker} />
                            ))}
                        </div>
                    </div>
                </section>

                {/* OVERLAY */}
                <div className="pointer-events-none fixed bottom-0 left-0 h-25 w-full">
                    <div className="absolute h-full w-full overflow-hidden" style={{ inset: 0 }}>
                        <div
                            className="pointer-none absolute z-[1] h-full w-full"
                            style={{
                                maskImage: 'linear-gradient(rgba(0, 0, 0, 0) 0%, rgb(0, 0, 0) 12.5%, rgb(0, 0, 0) 25%, rgba(0, 0, 0, 0) 37.5%)',
                                backdropFilter: 'blur(0.0546875px)',
                                willChange: 'auto',
                            }}
                        ></div>
                        <div
                            className="pointer-none absolute z-[2] h-full w-full"
                            style={{
                                maskImage: 'linear-gradient(rgba(0, 0, 0, 0) 12.5%, rgb(0, 0, 0) 25%, rgb(0, 0, 0) 37.5%, rgba(0, 0, 0, 0) 50%)',
                                backdropFilter: 'blur(0.109375px)',
                                willChange: 'auto',
                            }}
                        ></div>
                        <div
                            className="pointer-none absolute z-[3] h-full w-full"
                            style={{
                                maskImage: 'linear-gradient(rgba(0, 0, 0, 0) 25%, rgb(0, 0, 0) 37.5%, rgb(0, 0, 0) 50%, rgba(0, 0, 0, 0) 62.5%)',
                                backdropFilter: 'blur(0.21875px)',
                                willChange: 'auto',
                            }}
                        ></div>
                        <div
                            className="pointer-none absolute z-[4] h-full w-full"
                            style={{
                                maskImage: 'linear-gradient(rgba(0, 0, 0, 0) 37.5%, rgb(0, 0, 0) 50%, rgb(0, 0, 0) 62.5%, rgba(0, 0, 0, 0) 75%)',
                                backdropFilter: 'blur(0.4375px)',
                                willChange: 'auto',
                            }}
                        ></div>
                        <div
                            className="pointer-none absolute z-[5] h-full w-full"
                            style={{
                                maskImage: 'linear-gradient(rgba(0, 0, 0, 0) 50%, rgb(0, 0, 0) 62.5%, rgb(0, 0, 0) 75%, rgba(0, 0, 0, 0) 87.5%)',
                                backdropFilter: 'blur(0.875px)',
                                willChange: 'auto',
                            }}
                        ></div>
                        <div
                            className="pointer-none absolute z-[6] h-full w-full"
                            style={{
                                maskImage: 'linear-gradient(rgba(0, 0, 0, 0) 62.5%, rgb(0, 0, 0) 75%, rgb(0, 0, 0) 87.5%, rgba(0, 0, 0, 0) 100%)',
                                backdropFilter: 'blur(1.75px)',
                                willChange: 'auto',
                            }}
                        ></div>
                        <div
                            className="pointer-none absolute z-[7] h-full w-full"
                            style={{
                                maskImage: 'linear-gradient(rgba(0, 0, 0, 0) 75%, rgb(0, 0, 0) 87.5%, rgb(0, 0, 0) 100%)',
                                backdropFilter: 'blur(3.5px)',
                                willChange: 'auto',
                            }}
                        ></div>
                        <div
                            className="pointer-none absolute z-[8] h-full w-full"
                            style={{
                                maskImage: 'linear-gradient(rgba(0, 0, 0, 0) 87.5%, rgb(0, 0, 0) 100%)',
                                backdropFilter: 'blur(7px)',
                                willChange: 'auto',
                            }}
                        ></div>
                    </div>
                </div>
                {/* OVERLAY */}

                {/* MENTOR'S SECTION */}
                <section ref={mentorSection} className="relative flex w-full flex-col items-center justify-center">
                    <div className="max-w-9xl flex w-full flex-col items-center justify-start gap-4 px-6 py-10 sm:px-12 sm:py-16 md:px-16 md:py-24">
                        <p className="font-space text-xs text-white opacity-70 sm:text-sm md:text-base">Our Mentors</p>
                        <h2 className="font-space mb-3 max-w-[768px] text-center text-3xl font-bold text-white sm:text-4xl md:text-5xl">
                            Meet the Mentors Guiding Your <span className="text-gray-200 underline">Startup Journey</span>
                        </h2>
                        <p className="font-space max-w-[564px] text-center text-sm text-white opacity-80 sm:text-base md:text-lg">
                            Dibimbing oleh para ahli industri yang telah membangun dan mengembangkan startup secara nyata.
                        </p>

                        {/* MENTOR LIST */}
                        <div className="mt-6 grid w-full grid-cols-1 items-stretch gap-4 sm:grid-cols-2 md:grid-cols-3">
                            {mentors.map((mentor, index) => (
                                <MentorCard key={index} {...mentor} />
                            ))}
                        </div>
                    </div>
                </section>
                {/* MENTOR'S SECTION */}

                {/* JUDGES SECTION */}
                <section className="relative flex w-full flex-col items-center justify-center">
                    <div className="max-w-9xl flex w-full flex-col items-center justify-start gap-4 px-6 py-10 sm:px-12 sm:py-16 md:px-16 md:py-24">
                        {/* HEAD SECTION */}
                        <div className="flex w-full flex-col items-start justify-between gap-6 md:flex-row md:items-end">
                            <div className="flex max-w-[768px] flex-col items-start justify-start gap-4">
                                <p className="font-space text-xs text-white opacity-70 sm:text-sm md:text-base">The Judges</p>
                                <h2 className="font-space mb-3 text-3xl font-bold text-white sm:text-4xl md:text-5xl">
                                    Trusted Judges Bringing <span className="text-gray-200 underline">Industry Perspective</span>
                                </h2>
                            </div>
                            <Button>Daftar Sekarang</Button>
                        </div>
                        {/* JUDGE LIST */}
                        <div className="mt-6 grid w-full grid-cols-1 items-stretch gap-4 sm:grid-cols-2 md:grid-cols-3">
                            {judges.map((judge, index) => (
                                <MentorCard key={index} {...judge} />
                            ))}
                        </div>
                    </div>
                </section>
                {/* JUDGES SECTION */}

                {/* SHARING SESSION SECTION */}
                <section className="relative flex w-full flex-col items-center justify-center">
                    <div className="max-w-9xl flex w-full flex-col items-center justify-start gap-4 px-6 py-10 sm:px-12 sm:py-16 md:px-16 md:py-24">
                        <p className="font-space text-xs text-white opacity-70 sm:text-sm md:text-base">Sharing Session</p>
                        <h2 className="font-space mb-3 max-w-[768px] text-center text-3xl font-bold text-white sm:text-4xl md:text-5xl">
                            Inspiring Stories from <span className="text-gray-200 underline">Startup Founders</span>
                        </h2>
                        <p className="font-space max-w-[564px] text-center text-sm text-white opacity-80 sm:text-base md:text-lg">
                            Sesi berbagi pengalaman langsung dari para founder tentang perjalanan, tantangan, dan pelajaran berharga dalam membangun
                            startup.
                        </p>
                        {/* SHARING SESSION LIST */}
                        <div className="mt-6 grid w-full grid-cols-1 items-stretch gap-4 sm:grid-cols-2 md:grid-cols-3">
                            {sharingSession.map((person, index) => (
                                <MentorCard key={index} {...person} />
                            ))}
                        </div>
                    </div>
                </section>
                {/* SHARING SESSION SECTION */}

                {/* SCHEDULE SECTION */}
                {Event.showSchedule && (
                    <section ref={scheduleSection} className="relative flex w-full flex-col items-center justify-center">
                        <div className="max-w-9xl flex w-full flex-col items-center justify-start gap-4 px-6 py-10 sm:px-12 sm:py-16 md:px-16 md:py-24">
                            {/* HEAD SECTION */}
                            <div className="flex w-full flex-col items-start justify-between gap-6 md:flex-row md:items-end">
                                <div className="flex max-w-[678px] flex-col items-start justify-start gap-4">
                                    <p className="font-space text-xs text-white opacity-70 sm:text-sm md:text-base">Event's Schedule</p>
                                    <h2 className="font-space mb-3 text-3xl font-bold text-white sm:text-4xl md:text-5xl">
                                        Your Startup Camp Schedule and <span className="text-gray-200 underline">Daily Flow</span>
                                    </h2>
                                </div>
                                <Button>Daftar Sekarang</Button>
                            </div>
                            {/* SCHEDULE TABLE */}
                            {RundownDatas.map((rundowndData, key) => (
                                <Accordion
                                    type="single"
                                    collapsible
                                    className="w-full"
                                    defaultValue={key === 0 ? `rundown-item-${key}` : undefined}
                                    key={key}
                                >
                                    <AccordionItem value={`rundown-item-${key}`}>
                                        <ScheduleTable key={key}>
                                            <ScheduleTableHead>
                                                <AccordionTrigger className="py-0 text-sm sm:text-base md:text-lg">
                                                    {rundowndData.title} Schedule
                                                </AccordionTrigger>
                                            </ScheduleTableHead>
                                            <AccordionContent>
                                                <div className="flex w-full flex-col gap-2">
                                                    {rundowndData.data.map((data, index) => (
                                                        <ScheduleTableItem
                                                            key={index}
                                                            time={data.time}
                                                            total={data.duration}
                                                            title={data.activity}
                                                            description={data.description}
                                                        />
                                                    ))}
                                                </div>
                                            </AccordionContent>
                                        </ScheduleTable>
                                    </AccordionItem>
                                </Accordion>
                            ))}
                        </div>
                    </section>
                )}
                {/* SCHEDULE SECTION */}

                {/* SPONSOR SECTION */}
                <section ref={sponsorSection} className="relative flex w-full flex-col items-center justify-center">
                    <div className="max-w-9xl flex w-full flex-col items-center justify-start gap-4 px-6 py-10 sm:px-12 sm:py-16 md:px-16 md:py-24">
                        <p className="font-space text-xs text-white opacity-70 sm:text-sm md:text-base">Sponsors and Partners</p>
                        <h2 className="font-space mb-3 max-w-[768px] text-center text-3xl font-bold text-white sm:text-4xl md:text-5xl">
                            Meet the Sponsors and Partners Fueling Our
                            <span className="text-gray-200 underline"> Startup Journey</span>
                        </h2>
                        <p className="font-space max-w-[564px] text-center text-sm text-white opacity-80 sm:text-base md:text-lg">
                            Event ini didukung sponsor dan partner yang berperan besar dalam mewujudkan pengalaman terbaik bagi para peserta.
                        </p>

                        {/* SPONSOR LIST */}
                        {sponsors.length > 0 && (
                            <div className="mt-4 grid w-full grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3 md:gap-4">
                                {sponsors.map((sponsor) => (
                                    <SponsorItem key={sponsor.name} {...sponsor} />
                                ))}
                            </div>
                        )}

                        {/* MEDIA PARTNER LIST */}
                        {mediaPartners.length > 0 && (
                            <>
                                <p className="font-space mt-4 text-center text-xl font-semibold text-white opacity-90 md:text-2xl lg:text-3xl">
                                    Our Media Partner
                                </p>
                                <div className="grid w-full grid-cols-2 gap-2 sm:gap-3 md:mt-4 md:grid-cols-3 md:gap-4">
                                    {mediaPartners.map((partner) => (
                                        <SponsorItem key={partner.name} {...partner} />
                                    ))}
                                </div>
                            </>
                        )}

                        {/* BECOME A SPONSOR */}
                        <div className="mt-4 flex w-full flex-col items-start justify-between gap-6 rounded-md border border-dashed border-white/20 px-6 py-8 sm:rounded-lg md:flex-row md:items-center md:rounded-xl md:px-10 md:py-10">
                            <div className="flex max-w-xl flex-col gap-2">
                                <h3 className="font-space text-xl font-medium text-white md:text-2xl">
                                    {hasPartners ? 'Ingin ikut mendukung?' : 'Slot sponsor & media partner masih terbuka'}
                                </h3>
                                <p className="font-space text-sm text-white opacity-60 sm:text-base">
                                    Tampilkan brand-mu di depan mahasiswa dan founder muda paling ambisius di Bali. Hubungi tim kami untuk proposal
                                    kerja sama.
                                </p>
                            </div>
                            <Button href={sponsorHref}>Jadi Sponsor</Button>
                        </div>
                    </div>
                </section>
                {/* SPONSOR SECTION */}

                {/* FAQ SECTION */}
                <section ref={faqSection} className="relative flex w-full flex-col items-center justify-center">
                    <div className="max-w-9xl flex w-full flex-col items-center justify-start gap-4 px-6 py-10 sm:px-12 sm:py-16 md:px-16 md:py-24">
                        {/* TITLE */}
                        <p className="font-space text-xs text-white opacity-70 sm:text-sm md:text-base">Frequently Asked Question</p>
                        <h2 className="font-space mb-3 max-w-[768px] text-center text-3xl font-bold text-white sm:text-4xl md:text-5xl">
                            The Answers to Your Most <span className="text-gray-200 underline">Common Questions</span>
                        </h2>

                        {/* TITLE */}
                        <Accordion type="single" collapsible className="w-full max-w-xl">
                            {FAQDatas.map((faq, index) => (
                                <AccordionItem value={`item-${index}`} key={index}>
                                    <AccordionTrigger className="text-lg text-white sm:text-xl md:text-2xl">{faq.question}</AccordionTrigger>
                                    <AccordionContent className="text-sm text-white sm:text-lg md:text-xl">{faq.answer}</AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </div>
                </section>
                {/* FAQ SECTION */}

                {/* CALL TO ACTION SECTION */}
                <section ref={ctaSection} className="relative flex w-full flex-col items-center justify-center">
                    <div className="max-w-9xl relative flex w-full flex-col gap-8 px-0 pt-24 sm:px-0 md:px-16">
                        <div className="relative w-full overflow-hidden">
                            {/* BOX IMAGE */}
                            <div className="flex w-full flex-row items-center justify-start gap-4" aria-hidden="true">
                                {GALLERY_IMAGES.map((image, index) => (
                                    <div key={index} className="moveLeft aspect-video h-96 bg-gray-800 sm:h-96 md:h-80">
                                        <img
                                            src={`/assets/images/event-img-${image}.webp`}
                                            alt=""
                                            loading="lazy"
                                            className="h-full w-full object-cover"
                                        />
                                    </div>
                                ))}
                            </div>

                            {/* TEXT AREA */}
                            <div className="absolute top-0 left-0 flex h-full w-full flex-col items-start justify-center gap-2 px-8 py-8 sm:gap-4 md:flex-row md:items-center md:justify-between md:gap-8 md:py-0">
                                <h2 className="font-space relative z-10 w-full max-w-[468px] text-4xl font-semibold text-white sm:text-5xl md:text-6xl">
                                    Ready to Start Your Founder Journey?
                                </h2>
                                <div className="relative z-10 flex max-w-84 flex-col items-start justify-end gap-4 md:items-end">
                                    <p className="font-space text-sm text-white sm:text-base md:text-right md:text-lg">
                                        Daftarkan timmu sekarang dan mulai perjalanan membangun startup impianmu bersama BSC 2026
                                    </p>
                                    <Button>Daftar Sekarang</Button>
                                </div>

                                {/* OVERLAY */}
                                <div className="bg-custom-gradient absolute top-0 left-0 h-full w-full"></div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* CALL TO ACTION SECTION */}

                {/* FOOTER */}
                <footer className="mt-16 flex w-full flex-col items-center justify-center">
                    <div className="max-w-9xl flex w-full flex-col justify-center px-6 sm:px-12 md:px-16">
                        {/* MAIN FOOTER */}
                        <div className="flex w-full flex-col items-start justify-between gap-5 md:flex-row">
                            {/* ABOUT FOOTER */}
                            <div className="flex flex-col items-start justify-between gap-8 md:gap-24">
                                <div className="flex flex-col items-start justify-start gap-6">
                                    <a href="/">
                                        <img src="/assets/images/logo_bnw_full.webp" alt="Bali Startup Camp" className="h-10 sm:h-12 md:h-15" />
                                    </a>
                                    <p className="font-space text-sm text-white opacity-80 sm:text-base md:max-w-lg md:text-lg">
                                        {Event.name} adalah program intensif tahunan dari Primakara University untuk membentuk startup digital melalui
                                        proses ideasi, mentoring, dan pitching
                                    </p>
                                </div>

                                <div className="flex flex-col items-start justify-start gap-4">
                                    <p className="font-space max-w-sm text-sm text-white opacity-80 sm:text-base md:text-lg">Temukan kami di</p>
                                    <div className="flex flex-row items-center justify-start gap-3">
                                        {[
                                            { label: 'Instagram', href: Event.socials.instagram, Icon: InstagramIcon },
                                            { label: 'Facebook', href: Event.socials.facebook, Icon: FacebookIcon },
                                            { label: 'YouTube', href: Event.socials.youtube, Icon: YoutubeIcon },
                                        ].map(({ label, href, Icon }) => (
                                            <a
                                                key={label}
                                                href={href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={label}
                                                className="text-white"
                                            >
                                                <Icon className="h-6 w-6 text-white opacity-60 transition hover:opacity-100 sm:h-7 sm:w-7 md:h-8 md:w-8" />
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* NAVIGATION FOOTER */}
                            <div className="mt-8 flex w-full flex-row items-start justify-start gap-16 md:mt-19 md:w-auto md:justify-end lg:gap-24 xl:gap-32">
                                <div className="flex flex-col items-start justify-start gap-2">
                                    <p className="font-space text-sm font-medium text-white sm:text-base md:text-lg">Navigasi</p>
                                    <button
                                        onClick={() => scrollToSection('home')}
                                        className="font-base font-space text-left text-xs text-white opacity-70 hover:opacity-100 sm:text-sm md:text-base"
                                    >
                                        Home
                                    </button>
                                    <button
                                        onClick={() => scrollToSection('about')}
                                        className="font-base font-space text-left text-xs text-white opacity-70 hover:opacity-100 sm:text-sm md:text-base"
                                    >
                                        Tentang Kami
                                    </button>
                                    <button
                                        onClick={() => scrollToSection('benefits')}
                                        className="font-base font-space text-left text-xs text-white opacity-70 hover:opacity-100 sm:text-sm md:text-base"
                                    >
                                        Benefit
                                    </button>
                                    <button
                                        onClick={() => scrollToSection('speakers')}
                                        className="font-base font-space text-left text-xs text-white opacity-70 hover:opacity-100 sm:text-sm md:text-base"
                                    >
                                        Narasumber & Mentor
                                    </button>
                                    {Event.showSchedule && (
                                        <button
                                            onClick={() => scrollToSection('schedule')}
                                            className="font-base font-space text-left text-xs text-white opacity-70 hover:opacity-100 sm:text-sm md:text-base"
                                        >
                                            Jadwal Acara
                                        </button>
                                    )}
                                    <button
                                        onClick={() => scrollToSection('sponsor')}
                                        className="font-base font-space text-left text-xs text-white opacity-70 hover:opacity-100 sm:text-sm md:text-base"
                                    >
                                        Sponsor dan Partner
                                    </button>
                                    <button
                                        onClick={() => scrollToSection('faq')}
                                        className="font-base font-space text-left text-xs text-white opacity-70 hover:opacity-100 sm:text-sm md:text-base"
                                    >
                                        FAQ
                                    </button>
                                </div>
                                <div className="flex flex-col items-start justify-start gap-2">
                                    <p className="font-space text-sm font-medium text-white sm:text-base md:text-lg">Bantuan</p>
                                    {Event.admins.map((admin) => (
                                        <a
                                            key={admin.phone}
                                            href={whatsappLink(admin.phone, Event.helpMessage)}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="font-base font-space text-left text-xs text-white opacity-70 hover:opacity-100 sm:text-sm md:text-base"
                                        >
                                            Admin - {admin.name}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>
                        {/* MAIN FOOTER */}

                        {/* COPYRIGHT */}
                        <div className="mt-8 flex w-full flex-col items-center justify-between gap-2 border-t border-dashed border-white/30 pt-8 sm:flex-row md:gap-5">
                            <p className="font-space max-w-sm text-center text-sm text-white opacity-80 sm:text-left sm:text-base md:text-lg">
                                © 2026 BaliStartupCamp. All rights reserved.
                            </p>
                            <p className="font-space mb-6 max-w-sm text-center text-sm text-white opacity-80 sm:mb-0 sm:text-right sm:text-base md:text-lg">
                                Desain oleh Panitia BSC 2026
                            </p>
                        </div>
                        {/* COPYRIGHT */}
                    </div>
                    <div className="w-full">
                        <FooterWordmark text={Event.shortName} />
                    </div>
                </footer>
            </main>
        </ReactLenis>
    );
}
