import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HiChevronDown, HiOutlineClock, HiArrowRight } from 'react-icons/hi';

// Guides for buyers and sellers on Mobile Vend
const posts = [
    {
        tag: 'Buying',
        title: '10 things to check before you buy a used phone',
        minutes: 4,
        excerpt: 'A five-minute check at the meet-up saves you from most bad deals. Here is exactly what to look at.',
        body: [
            'Compare the listing with the phone in your hand. On Mobile Vend every listing shows the condition, whether the phone is original or a copy, how many months it was used and why the seller is selling it. If anything doesn\'t match, ask before you pay.',
            'Then go through this list: (1) check the IMEI by dialling *#06# and compare it with the box; (2) make sure the phone is signed out of iCloud or Google so it isn\'t locked to the old owner; (3) look at battery health in settings — under 80% means a battery replacement soon; (4) test the screen for dead pixels and touch on every corner; (5) try both cameras and the flash; (6) make a call to test the speaker and microphone; (7) plug in a charger to check the port; (8) test Wi-Fi, Bluetooth and the SIM slot; (9) press every button and the fingerprint or face unlock; (10) look for swollen edges or gaps, which can mean a swollen battery or a previous repair.',
            'If the phone passes, you can pay from your dashboard and the listing is marked as sold.',
        ],
    },
    {
        tag: 'Selling',
        title: 'How to price your phone so it sells fast',
        minutes: 3,
        excerpt: 'Price too high and nobody calls. Too low and you lose money. Use these rules of thumb.',
        body: [
            'Start from what you paid. Buyers on Mobile Vend can see your original purchase price next to your selling price, along with how much they save — so a fair discount is visible at a glance.',
            'As a rough guide: "Almost New" phones usually sell for 70–80% of the original price, "Used - Like New" for 60–70%, "Used - No Other Problems" for 50–60%, and "Used - With Some Problems" for 35–50%. Knock off a little more for every year of use, and for flagship models that already have a newer version out.',
            'Browse your phone\'s brand page and sort by price to see what similar phones are listed for. If yours is priced near the bottom of that range, it will usually sell first. Want more attention? Use "Promote Now" in My Products to feature your listing on the home page.',
        ],
    },
    {
        tag: 'Selling',
        title: 'Taking photos that make your phone stand out',
        minutes: 2,
        excerpt: 'Your photo is the first thing buyers see on every card. A clear one makes all the difference.',
        body: [
            'Clean the phone first — fingerprints and dust show up badly in photos. Place it on a plain white or light background, near a window in daylight, and avoid using the flash.',
            'Turn the screen on so buyers can see it works, and show the front straight-on. If there are scratches or dents, mention them honestly in the description: buyers trust honest listings more, and it avoids arguments at the meet-up.',
            'You don\'t need to worry about file size — Mobile Vend resizes your photo automatically when you upload it.',
        ],
    },
    {
        tag: 'Safety',
        title: 'Staying safe when you meet a buyer or seller',
        minutes: 3,
        excerpt: 'Most deals happen face to face. A few simple habits keep them safe for both sides.',
        body: [
            'Meet in a busy public place during the day — a shopping mall, a well-known shop or a crowded market. When you book a phone on Mobile Vend you give a meet-up location; choose one you are comfortable with, and consider bringing a friend.',
            'Prefer sellers with the green verified badge: our admins verify trusted sellers. Check the phone thoroughly before paying, and never send money in advance to someone you haven\'t met for a phone you haven\'t seen.',
            'If a listing looks suspicious — a price that is far too low, a seller who refuses to meet, or a "copy" sold as original — use the Report button on the listing. Reported phones are reviewed by our admins, who can remove them.',
        ],
    },
    {
        tag: 'Guide',
        title: 'How buying works on Mobile Vend, step by step',
        minutes: 2,
        excerpt: 'From finding a phone to paying for it — the whole journey in one place.',
        body: [
            '1. Find a phone: browse all phones or pick a brand, then sort by price. Each card shows the condition, location, months of use and how much you save.',
            '2. Book it: open the phone and choose "Buy This Phone". Enter your number and a meet-up location. The booking appears in My orders straight away, and the seller can see it.',
            '3. Or save it for later: "Add My Wiselist" keeps the phone in your wishlist, where you can pay for it whenever you are ready.',
            '4. Pay: in My orders or My Wishlist choose "Purchased Now" and complete the checkout. The phone is then marked as sold, you get a transaction ID, and the seller sees you in My Buyers.',
        ],
    },
    {
        tag: 'Trust',
        title: 'What the verified seller badge means',
        minutes: 2,
        excerpt: 'Why some sellers have a green tick — and how to get one.',
        body: [
            'The green verified badge appears on a seller\'s phones and on their seller card once a Mobile Vend admin has verified the account. It tells buyers the seller has been checked by our team.',
            'Buyers tend to trust verified sellers more, so their phones often sell faster. To be considered, keep your listings accurate, describe problems honestly and respond to buyers quickly. Listings that buyers report are reviewed by our admins and can be removed.',
        ],
    },
];

const tagTone = {
    Buying: 'bg-primary/10 text-primary',
    Selling: 'bg-secondary/20 text-secondary',
    Safety: 'bg-error/10 text-error',
    Guide: 'bg-info/10 text-info',
    Trust: 'bg-accent/15 text-accent',
};

const Blogs = () => {
    const [open, setOpen] = useState(0);
    return (
        <section className='mx-auto max-w-4xl px-4 pb-10 pt-10 sm:px-6'>
            <span className='section-eyebrow'>Blog</span>
            <h1 className='section-title mt-3'>Guides for <span className='text-gradient'>buyers & sellers</span></h1>
            <p className='mb-10 mt-2 max-w-2xl text-base-content/60'>
                Practical tips for buying and selling second-hand phones safely — and how to get the most out of Mobile Vend.
            </p>
            <div className='space-y-4'>
                {posts.map((post, i) => {
                    const isOpen = open === i;
                    return (
                        <article key={post.title} className={`surface overflow-hidden transition ${isOpen ? 'border-primary/40 shadow-lift' : 'hover:border-primary/30'}`}>
                            <button type='button' onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen}
                                className='flex w-full items-start justify-between gap-4 p-6 text-left'>
                                <div>
                                    <div className='flex items-center gap-3 text-xs font-semibold'>
                                        <span className={`rounded-full px-2.5 py-1 ${tagTone[post.tag]}`}>{post.tag}</span>
                                        <span className='flex items-center gap-1 text-base-content/50'><HiOutlineClock className='h-3.5 w-3.5' /> {post.minutes} min read</span>
                                    </div>
                                    <h2 className='mt-3 text-xl font-extrabold tracking-tight'>{post.title}</h2>
                                    <p className='mt-1.5 text-sm text-base-content/60'>{post.excerpt}</p>
                                </div>
                                <HiChevronDown className={`mt-1 h-5 w-5 shrink-0 text-primary transition duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                            </button>
                            <div className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                                <div className='overflow-hidden'>
                                    <div className='space-y-3 border-t border-base-300/70 px-6 pb-6 pt-5 text-[15px] leading-relaxed text-base-content/75'>
                                        {post.body.map((p, j) => <p key={j}>{p}</p>)}
                                    </div>
                                </div>
                            </div>
                        </article>
                    );
                })}
            </div>
            <div className='mt-12 flex flex-col items-center justify-between gap-4 rounded-3xl bg-neutral p-8 text-neutral-content sm:flex-row'>
                <div>
                    <h2 className='text-xl font-bold'>Ready to find your next phone?</h2>
                    <p className='mt-1 text-sm text-neutral-content/70'>Honest listings from real sellers, sorted the way you like.</p>
                </div>
                <Link to='/categories' className='btn-gradient h-12 rounded-2xl px-6'>Browse phones <HiArrowRight className='ml-1 h-5 w-5' /></Link>
            </div>
        </section>
    );
};

export default Blogs;
