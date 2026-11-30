import React, { useState } from 'react';
import { HiChevronDown } from 'react-icons/hi';
import SectionHeading from '../../Shared/SectionHeading/SectionHeading';

const faqs = [
    {
        q: 'Do phones come with a warranty?',
        a: 'Mobile Vend connects you with the seller, so we can\'t offer a warranty ourselves. If the seller still has a warranty or offers one, you get it — check the listing description or ask the seller before you buy.',
    },
    {
        q: 'How do I know a phone is in good condition?',
        a: 'Every listing states its condition, whether it\'s original, how many months it was used and why it\'s being sold. Read the description carefully, check the phone at the meet-up, and prefer sellers with the green verified badge.',
    },
    {
        q: 'What if a seller cheats me?',
        a: 'Use the Report button on the listing so our admins can review it, and contact us with the seller\'s email and number. Reported listings can be removed and sellers can lose their verified status.',
    },
    {
        q: 'How do I sell my phone?',
        a: 'Create a seller account, open your dashboard and choose “Add A Products”. Add a photo, the condition and your price — your listing goes live immediately, and you can promote it to the home page.',
    },
];

const FaqSection = () => {
    const [open, setOpen] = useState(0);
    return (
        <section className='grid gap-10 lg:grid-cols-5'>
            <div className='lg:col-span-2'>
                <SectionHeading eyebrow='FAQ' title='Frequently Asked Question' text='Everything you need to know about buying and selling on Mobile Vend.' />
            </div>
            <div className='space-y-3 lg:col-span-3'>
                {faqs.map((item, i) => {
                    const isOpen = open === i;
                    return (
                        <div key={item.q} className={`surface overflow-hidden transition ${isOpen ? 'border-primary/40 shadow-lift' : ''}`}>
                            <button type='button' onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen}
                                className='flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-bold'>
                                {item.q}
                                <HiChevronDown className={`h-5 w-5 shrink-0 text-primary transition duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                            </button>
                            <div className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                                <p className='overflow-hidden px-6 text-sm leading-relaxed text-base-content/65'>
                                    <span className='block pb-5'>{item.a}</span>
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};

export default FaqSection;
