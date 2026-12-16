import type { Template } from 'tinacms';

export const tableBlockSchema: Template = {
  name: 'TableBlock',
  label: 'Table',
  fields: [
    {
      type: 'string',
      name: 'caption',
      label: 'Caption',
    },
    {
      type: 'object',
      name: 'rows',
      label: 'Rows',
      list: true,
      ui: {
        itemProps: (item) => ({
          label: item?.header
            ? 'Header row'
            : item?.cells?.length
              ? `Row (${item.cells.length} cell${item.cells.length === 1 ? '' : 's'})`
              : 'Row',
        }),
        defaultItem: {
          header: false,
          cells: [
            {
              text: '',
              header: false,
              colSpan: 1,
              rowSpan: 1,
              align: 'left',
            },
          ],
        },
      },
      fields: [
        {
          type: 'boolean',
          name: 'header',
          label: 'Header row',
          description: 'Render every cell in this row as a table header cell.',
        },
        {
          type: 'object',
          name: 'cells',
          label: 'Cells',
          list: true,
          ui: {
            itemProps: (item) => ({
              label: item?.text || (item?.header ? 'Header cell' : 'Empty cell'),
            }),
            defaultItem: {
              text: '',
              header: false,
              colSpan: 1,
              rowSpan: 1,
              align: 'left',
            },
          },
          fields: [
            {
              type: 'string',
              name: 'text',
              label: 'Text',
              ui: {
                component: 'textarea',
              },
            },
            {
              type: 'boolean',
              name: 'header',
              label: 'Header cell',
              description: 'Render this cell as a header cell (th).',
            },
            {
              type: 'number',
              name: 'colSpan',
              label: 'Column span',
              description: 'Number of columns this cell spans (default 1).',
            },
            {
              type: 'number',
              name: 'rowSpan',
              label: 'Row span',
              description: 'Number of rows this cell spans (default 1).',
            },
            {
              type: 'string',
              name: 'align',
              label: 'Alignment',
              options: ['left', 'center', 'right'],
            },
          ],
        },
      ],
    },
  ],
  ui: {
    defaultItem: {
      caption: '',
      rows: [
        {
          header: true,
          cells: [
            { text: 'Column 1', header: true, colSpan: 1, rowSpan: 1, align: 'left' },
            { text: 'Column 2', header: true, colSpan: 1, rowSpan: 1, align: 'left' },
          ],
        },
        {
          header: false,
          cells: [
            { text: '', header: false, colSpan: 1, rowSpan: 1, align: 'left' },
            { text: '', header: false, colSpan: 1, rowSpan: 1, align: 'left' },
          ],
        },
      ],
    },
  },
};
