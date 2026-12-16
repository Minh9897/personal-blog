import React from 'react';
import Link from 'next/link';
import { tinaField } from 'tinacms/dist/react';
import { PageBlocksCallout } from '@/tina/__generated__/types';
import { ArrowRight } from 'lucide-react';
import { Section } from '../layout/section';

export const Callout = ({ data }: { data: PageBlocksCallout }) => {
    return (
        <Section className='max-w-4xl py-6 md:py-8'>
            <Link
                data-tina-field={tinaField(data, 'url')}
                href={data.url!}
                className='pixel-panel group mx-auto flex w-fit max-w-full flex-wrap items-center gap-4 px-5 py-3 transition-colors duration-100 hover:border-gold'
            >
                <span data-tina-field={tinaField(data, 'text')} className='text-[1.25rem] leading-[1.3] text-cream'>
                    {data.text}
                </span>
                <span className='inline-flex size-8 shrink-0 items-center justify-center border-2 border-cream bg-gold text-night transition-colors duration-100 group-hover:bg-cream'>
                    <ArrowRight className='size-4' aria-hidden='true' />
                </span>
            </Link>
        </Section>
    );
};
