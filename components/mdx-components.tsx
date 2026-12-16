import { format } from 'date-fns';
import React from 'react';
import { Components, TinaMarkdown, TinaMarkdownContent } from 'tinacms/dist/rich-text';
import Image from 'next/image';
import { Prism } from 'tinacms/dist/rich-text/prism';
import { Video } from './blocks/video';
import { PageBlocksVideo } from '@/tina/__generated__/types';
import { Mermaid } from './blocks/mermaid';
import { TableBlock, type TableBlockProps } from './blocks/table-block';
import { QuantizationFigure, type QuantizationFigureProps } from './blocks/quantization-figure';

function getContrastColor(hex: string): string {
  const c = hex.replace('#', '');
  const r = parseInt(c.substring(0, 2), 16);
  const g = parseInt(c.substring(2, 4), 16);
  const b = parseInt(c.substring(4, 6), 16);
  // Perceived luminance (WCAG formula)
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5 ? 'var(--highlight-text-dark)' : 'var(--highlight-text-light)';
}

export const components: Components<{
  BlockQuote: {
    children: TinaMarkdownContent;
    authorName: string;
  };
  DateTime: {
    format?: string;
  };
  NewsletterSignup: {
    placeholder: string;
    buttonText: string;
    children: TinaMarkdownContent;
    disclaimer?: TinaMarkdownContent;
  };
  video: PageBlocksVideo;
  TableBlock: TableBlockProps;
  QuantizationFigure: QuantizationFigureProps;
}> = {
  code_block: (props) => {
    if (!props) {
      return <></>;
    }
    
    if (props.lang === 'mermaid') {
      return <Mermaid value={props.value} />
    }

    return <Prism lang={props.lang} value={props.value} />;
  },
  table: (props: {
    align?: ('center' | 'left' | 'right')[];
    tableRows?: { tableCells: { value: TinaMarkdownContent }[] }[];
    children?: React.ReactNode;
  } | undefined) => {
    return (
      <div className='blog-table not-prose overflow-x-auto'>
        <table className='w-full'>{props?.children}</table>
      </div>
    );
  },
  BlockQuote: (props: {
    children: TinaMarkdownContent;
    authorName: string;
  }) => {
    return (
      <div>
        <blockquote>
          <TinaMarkdown content={props.children} />
          {props.authorName}
        </blockquote>
      </div>
    );
  },
  DateTime: (props) => {
    const dt = React.useMemo(() => {
      return new Date();
    }, []);

    switch (props.format) {
      case 'iso':
        return <span>{format(dt, 'yyyy-MM-dd')}</span>;
      case 'utc':
        return <span>{format(dt, 'eee, dd MMM yyyy HH:mm:ss OOOO')}</span>;
      case 'local':
        return <span>{format(dt, 'P')}</span>;
      default:
        return <span>{format(dt, 'P')}</span>;
    }
  },
  NewsletterSignup: (props) => {
    return (
      <div className='not-prose pixel-panel my-8 p-5 sm:p-6'>
        <div className='prose max-w-none'>
          <TinaMarkdown content={props.children} />
        </div>
        <form className='mt-5 flex flex-col gap-3 sm:flex-row'>
          <label htmlFor='email-address' className='sr-only'>
            Email address
          </label>
          <input
            id='email-address'
            name='email-address'
            type='email'
            autoComplete='email'
            required
            className='w-full border-[3px] border-cream/40 bg-night px-4 py-2.5 font-terminal text-[1.25rem] text-cream placeholder:text-cream/55 focus:border-cyan focus:outline-none sm:max-w-sm'
            placeholder={props.placeholder}
          />
          <button type='submit' className='pixel-btn pixel-btn--sm shrink-0'>
            {props.buttonText}
          </button>
        </form>
        <div className='mt-3 text-base text-cream/65'>
          {props.disclaimer && <TinaMarkdown content={props.disclaimer} />}
        </div>
      </div>
    );
  },
  img: (props) => {
    if (!props) {
      return <></>;
    }
    return (
      <span className='flex items-center justify-center'>
        <Image
          src={props.url}
          alt={props.alt || ''}
          width={500}
          height={500}
          className='h-auto max-w-full border-[3px] border-cream shadow-[5px_5px_0_var(--color-cyan)]'
        />
      </span>
    );
  },
  highlight: (props: { children: React.ReactNode; color?: string } | undefined) => (
    <mark style={{ backgroundColor: props?.color, color: getContrastColor(props?.color ?? '') }}>
      {props?.children}
    </mark>
  ),
  mermaid: (props: any) => <Mermaid {...props} />,
  TableBlock: (props) => <TableBlock {...props} />,
  QuantizationFigure: (props) => <QuantizationFigure {...props} />,
  video: (props) => {
    return <Video data={props} />;
  },
};
