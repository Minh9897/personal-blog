import type { Template } from 'tinacms';

export const quantizationFigureSchema: Template = {
  name: 'QuantizationFigure',
  label: 'Quantization Figure',
  fields: [
    {
      type: 'string',
      name: 'caption',
      label: 'Caption',
      ui: {
        component: 'textarea',
      },
    },
    {
      type: 'number',
      name: 'initialBits',
      label: 'Initial bits',
      description: 'Starting bit width, 1–8. Defaults to 3.',
    },
  ],
  ui: {
    defaultItem: {
      caption:
        'A smooth signal quantised to evenly spaced levels. Switch rounding modes to compare the one-draw staircase with the time average.',
      initialBits: 3,
    },
  },
};
