import dynamic from 'next/dynamic';

const MermaidElement = dynamic(() => import('../mermaid-renderer'), {
  ssr: false,
  loading: () => (
    <div className='mermaid-diagram not-prose flex min-h-40 items-center justify-center font-pixel text-[10px] leading-[1.6] text-cream/70'>
      Loading diagram...
    </div>
  ),
});

export function Mermaid(props: { value: string }) {
  if (!props?.value) return null;
  return <MermaidElement value={props.value} />;
}
