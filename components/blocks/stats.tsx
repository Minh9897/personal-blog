import { tinaField } from "tinacms/dist/react";
import { PageBlocksStats } from "@/tina/__generated__/types";
import { Section } from "../layout/section";

export const Stats = ({ data }: { data: PageBlocksStats }) => {
    return (
        <Section background={data.background!}>
            <div className="mx-auto max-w-5xl space-y-8 px-6 md:space-y-16">
                <div className="relative z-10 mx-auto max-w-xl space-y-6 text-center">
                    <h2 className="text-balance font-pixel text-[clamp(1.5rem,3.5vw,2.4rem)] uppercase leading-[1.35] text-gold" data-tina-field={tinaField(data, 'title')}>{data.title}</h2>
                    <p className="text-[1.3rem] leading-snug text-cream/70" data-tina-field={tinaField(data, 'description')}>{data.description}</p>
                </div>

                <div className="pixel-panel grid divide-y divide-cream/15 *:text-center md:grid-cols-3 md:divide-x md:divide-y-0">
                    {data.stats?.map((stat) => (
                        <div key={stat?.type} className="space-y-4 px-4 py-8">
                            <div className="font-pixel text-4xl leading-[1.3] text-cyan" data-tina-field={tinaField(stat, 'stat')}>{stat!.stat}</div>
                            <p className="text-[1.2rem] leading-snug text-cream/70" data-tina-field={tinaField(stat, 'type')}>{stat!.type}</p>
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    )
}
