import type { Collection } from 'tinacms';

const Fiction: Collection = {
  label: 'Fiction',
  name: 'fiction',
  path: 'content/fiction',
  format: 'mdx',
  ui: {
    router: ({ document }) => {
      return `/fiction/${document._sys.breadcrumbs.join('/')}`;
    },
  },
  fields: [
    {
      type: 'string',
      label: 'Title',
      name: 'title',
      isTitle: true,
      required: true,
    },
    {
      type: 'string',
      label: 'Excerpt',
      name: 'excerpt',
      required: true,
      ui: {
        component: 'textarea',
      },
    },
    {
      type: 'datetime',
      label: 'Published',
      name: 'date',
      required: true,
      ui: {
        dateFormat: 'MMMM DD YYYY',
        timeFormat: 'hh:mm A',
      },
    },
    {
      type: 'rich-text',
      label: 'Story',
      name: '_body',
      isBody: true,
    },
  ],
};

export default Fiction;
