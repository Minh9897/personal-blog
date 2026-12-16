'use client';
import Image from 'next/image';
import Link from 'next/link';
import * as React from 'react';
import { tinaField } from 'tinacms/dist/react';
import { PageBlocksHero, PageBlocksHeroImage } from '../../tina/__generated__/types';
import { Icon } from '../icon';
import { Section } from '../layout/section';
import { Button } from '../ui/button';
import HeroVideoDialog from '../ui/hero-video-dialog';

const riseStyle = (i: number) => ({ '--i': i }) as React.CSSProperties;

export const Hero = ({ data }: { data: PageBlocksHero }) => {
  return (
    <Section>
      <div className='mx-auto max-w-4xl text-center'>
        {data.headline && (
          <h1
            data-tina-field={tinaField(data, 'headline')}
            className='pixel-rise mt-6 text-balance font-pixel text-[clamp(1.85rem,4.5vw,3.35rem)] uppercase leading-[1.32] text-cream [text-shadow:4px_4px_0_var(--color-deep-pink)]'
            style={riseStyle(0)}
          >
            {data.headline}
          </h1>
        )}
        {data.tagline && (
          <p
            data-tina-field={tinaField(data, 'tagline')}
            className='pixel-rise mx-auto mt-6 max-w-2xl text-balance text-[1.35rem] leading-snug text-cream/75'
            style={riseStyle(1)}
          >
            {data.tagline}
          </p>
        )}

        <div
          className='pixel-rise mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row'
          style={riseStyle(2)}
        >
          {data.actions &&
            data.actions.map((action) => (
              <div key={action!.label} data-tina-field={tinaField(action)}>
                <Button
                  asChild
                  size='lg'
                  variant={action!.type === 'link' ? 'outline' : 'default'}
                >
                  <Link href={action!.link!}>
                    {action?.icon && <Icon data={action?.icon} />}
                    <span>{action!.label}</span>
                  </Link>
                </Button>
              </div>
            ))}
        </div>
      </div>

      {data.image && (
        <div
          className='pixel-rise mx-auto mt-10 max-w-4xl border-[3px] border-cream bg-panel p-3 shadow-[7px_7px_0_var(--color-cyan)] sm:p-4'
          style={riseStyle(3)}
          data-tina-field={tinaField(data, 'image')}
        >
          <ImageBlock image={data.image} />
        </div>
      )}
    </Section>
  );
};

const ImageBlock = ({ image }: { image: PageBlocksHeroImage }) => {
  if (image.videoUrl) {
    let videoId = '';
    if (image.videoUrl) {
      const embedPrefix = '/embed/';
      const idx = image.videoUrl.indexOf(embedPrefix);
      if (idx !== -1) {
        videoId = image.videoUrl.substring(idx + embedPrefix.length).split('?')[0];
      }
    }
    const thumbnailSrc = image.src
      ? image.src!
      : videoId
        ? `https://i3.ytimg.com/vi/${videoId}/maxresdefault.jpg`
        : '';

    return (
      <HeroVideoDialog
        videoSrc={image.videoUrl}
        thumbnailSrc={thumbnailSrc}
        thumbnailAlt='Hero Video'
      />
    );
  }

  if (image.src) {
    return (
      <Image
        className='relative h-auto w-full border-2 border-cream/25'
        alt={image!.alt || ''}
        src={image!.src!}
        height={4000}
        width={3000}
      />
    );
  }

  return null;
};
