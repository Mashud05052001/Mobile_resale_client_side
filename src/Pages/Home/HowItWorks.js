import React from 'react';
import { HiOutlineSearch, HiOutlineCalendar, HiOutlineCreditCard, HiOutlineBadgeCheck, HiOutlineFlag, HiOutlineChatAlt2 } from 'react-icons/hi';
import SectionHeading from '../../Shared/SectionHeading/SectionHeading';

const steps = [
    { Icon: HiOutlineSearch, title: 'Find a phone', text: 'Browse by brand, sort by price and read the real condition, months of use and reason for selling.' },
    { Icon: HiOutlineCalendar, title: 'Book it', text: 'Book the phone with your number and a meet-up spot. It lands in your orders straight away.' },
    { Icon: HiOutlineCreditCard, title: 'Pay securely', text: 'Pay from your dashboard. The listing is marked sold and the seller sees you as the buyer.' },
];
const trust = [
    { Icon: HiOutlineBadgeCheck, title: 'Verified sellers', text: 'Our admins verify trusted sellers — look for the green badge.' },
    { Icon: HiOutlineFlag, title: 'Report listings', text: 'Something looks off? Report it and an admin will review it.' },
    { Icon: HiOutlineChatAlt2, title: 'Talk to the seller', text: 'Every listing shows the seller\'s phone number and email.' },
];

const HowItWorks = () => (
    <section>
        <SectionHeading eyebrow='How it works' title='From browsing to buying in three steps' center />
        <div className='grid gap-5 md:grid-cols-3'>
            {steps.map(({ Icon, title, text }, i) => (
                <div key={title} className='surface relative overflow-hidden p-7'>
                    <span className='absolute right-5 top-3 text-7xl font-extrabold text-base-content/[0.05]'>{i + 1}</span>
                    <span className='grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-primary to-fuchsia-500 text-white shadow-lg shadow-primary/30'>
                        <Icon className='h-6 w-6' />
                    </span>
                    <h3 className='mt-5 text-lg font-bold'>{title}</h3>
                    <p className='mt-2 text-sm leading-relaxed text-base-content/60'>{text}</p>
                </div>
            ))}
        </div>
        <div className='mt-5 grid gap-5 rounded-3xl bg-neutral p-7 text-neutral-content sm:grid-cols-3 md:p-9'>
            {trust.map(({ Icon, title, text }) => (
                <div key={title} className='flex gap-4'>
                    <span className='grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/10 text-secondary'><Icon className='h-6 w-6' /></span>
                    <div>
                        <h3 className='font-bold'>{title}</h3>
                        <p className='mt-1 text-sm text-neutral-content/70'>{text}</p>
                    </div>
                </div>
            ))}
        </div>
    </section>
);

export default HowItWorks;
