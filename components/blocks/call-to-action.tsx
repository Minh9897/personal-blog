import Link from 'next/link'
import { tinaField } from 'tinacms/dist/react';
import { Button } from '@/components/ui/button'
import { PageBlocksCta } from '@/tina/__generated__/types';
import { Icon } from '../icon';
import { Section } from '../layout/section';

export const CallToAction = ({ data }: { data: PageBlocksCta }) => {
    return (
        <Section className='max-w-4xl'>
            <div className='pixel-panel px-5 py-10 text-center sm:px-8'>
                <h2 className='text-balance font-pixel text-[clamp(1.5rem,3.5vw,2.4rem)] uppercase leading-[1.35] text-gold' data-tina-field={tinaField(data, 'title')}>{data.title}</h2>
                <p className='mx-auto mt-4 max-w-xl text-[1.3rem] leading-snug text-cream/70' data-tina-field={tinaField(data, 'description')}>{data.description}</p>

                <div className='mt-9 flex flex-wrap justify-center gap-4'>
                    {data.actions && data.actions.map(action => (
                        <div key={action!.label} data-tina-field={tinaField(action)}>
                            <Button
                                asChild
                                size='lg'
                                variant={action!.type === 'link' ? 'outline' : 'default'}>
                                <Link href={action!.link!}>
                                    {action?.icon && (<Icon data={action?.icon} />)}
                                    <span className='text-nowrap'>{action!.label}</span>
                                </Link>
                            </Button>
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    )
}
