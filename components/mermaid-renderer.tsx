import { useIntersectionObserver } from 'usehooks-ts';
import mermaid from 'mermaid';

let initialized = false;

function initMermaid() {
  if (initialized) return;
  initialized = true;

  mermaid.initialize({
    startOnLoad: false,
    theme: 'base',
    fontFamily: "'VT323', ui-monospace, 'Courier New', monospace",
    themeVariables: {
      background: '#0b0e22',
      mainBkg: '#181c3c',
      primaryColor: '#181c3c',
      primaryTextColor: '#fff6d6',
      primaryBorderColor: '#ffd23f',
      secondaryColor: '#ffd23f',
      secondaryTextColor: '#0b0d1c',
      secondaryBorderColor: '#0b0d1c',
      tertiaryColor: '#111533',
      tertiaryTextColor: '#fff6d6',
      tertiaryBorderColor: '#4be3f5',
      nodeBorder: '#ffd23f',
      nodeTextColor: '#fff6d6',
      lineColor: '#4be3f5',
      textColor: '#fff6d6',
      titleColor: '#ffd23f',
      clusterBkg: '#111533',
      clusterBorder: '#4be3f5',
      edgeLabelBackground: '#0b0e22',
      actorBkg: '#181c3c',
      actorBorder: '#ffd23f',
      actorTextColor: '#fff6d6',
      actorLineColor: '#4be3f5',
      signalColor: '#4be3f5',
      signalTextColor: '#fff6d6',
      labelBoxBkgColor: '#ffd23f',
      labelBoxBorderColor: '#0b0d1c',
      labelTextColor: '#0b0d1c',
      loopTextColor: '#fff6d6',
      noteBkgColor: '#ffd23f',
      noteBorderColor: '#0b0d1c',
      noteTextColor: '#0b0d1c',
      fontSize: '18px',
    },
    themeCSS: `
      .node rect, .node polygon, .node circle, .node ellipse, .node path,
      .cluster rect, .actor, .labelBox, .note {
        stroke-width: 2px !important;
      }
      .edgePath .path, .flowchart-link, .relation, .messageLine0, .messageLine1 {
        stroke: #4be3f5 !important;
        stroke-width: 2px !important;
      }
      .nodeLabel, .edgeLabel, .label, .cluster-label, .messageText, .loopText, .noteText {
        font-weight: 400 !important;
      }
    `,
  });
}

export default function MermaidElement({ value }: { value: string }) {
  const { ref } = useIntersectionObserver({
    threshold: 0.01,
    freezeOnceVisible: true,
    onChange(isIntersecting, entry) {
      if (!isIntersecting) return;
      initMermaid();
      mermaid.run({ nodes: [entry.target as HTMLElement] });
    },
  });

  return (
    <div contentEditable={false} className='mermaid-diagram not-prose'>
      <pre ref={ref} suppressHydrationWarning>
        {value}
      </pre>
    </div>
  );
}
