import React from 'react';

export interface TableBlockCell {
  text?: string | null;
  header?: boolean | null;
  colSpan?: number | null;
  rowSpan?: number | null;
  align?: string | null;
}

export interface TableBlockRow {
  header?: boolean | null;
  cells?: (TableBlockCell | null)[] | null;
}

export interface TableBlockProps {
  caption?: string | null;
  rows?: (TableBlockRow | null)[] | null;
}

function normalizeSpan(value: number | null | undefined, max?: number): number | undefined {
  const parsed = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(parsed)) return undefined;

  const rounded = Math.floor(parsed);
  if (rounded <= 1) return undefined;

  if (max !== undefined) {
    const bounded = Math.min(rounded, max);
    return bounded > 1 ? bounded : undefined;
  }

  return Math.min(rounded, 1000);
}

export function TableBlock({ caption, rows }: TableBlockProps) {
  const safeRows = (rows ?? []).filter(
    (row): row is TableBlockRow =>
      Boolean(row && Array.isArray(row.cells) && row.cells.some(Boolean)),
  );

  if (safeRows.length === 0) return null;

  return (
    <div className='blog-table not-prose overflow-x-auto'>
      <table className='w-full'>
        {caption && <caption>{caption}</caption>}
        <tbody>
          {safeRows.map((row, rowIndex) => {
            const rowIsHeader = Boolean(row.header);
            const remainingRows = safeRows.length - rowIndex;

            return (
              <tr key={rowIndex}>
                {(row.cells ?? []).map((cell, cellIndex) => {
                  if (!cell) return null;

                  const isHeader = rowIsHeader || Boolean(cell.header);
                  const Cell = isHeader ? 'th' : 'td';
                  const colSpan = normalizeSpan(cell.colSpan);
                  const rowSpan = normalizeSpan(cell.rowSpan, remainingRows);
                  const textAlign =
                    cell.align === 'left' || cell.align === 'center' || cell.align === 'right'
                      ? cell.align
                      : undefined;

                  return (
                    <Cell
                      key={cellIndex}
                      scope={isHeader ? 'col' : undefined}
                      colSpan={colSpan}
                      rowSpan={rowSpan}
                      style={textAlign ? { textAlign } : undefined}
                    >
                      {cell.text || '\u00a0'}
                    </Cell>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
