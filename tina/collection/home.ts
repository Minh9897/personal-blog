import type { Collection } from "tinacms";

const Home: Collection = {
  label: "Landing Page",
  name: "home",
  path: "content/home",
  format: "json",
  fields: [
    {
      type: "string",
      label: "Headline",
      name: "heroHeadline",
      isTitle: true,
      required: true,
    },
    {
      type: "string",
      label: "Intro",
      name: "heroIntro",
      ui: { component: "textarea" },
      required: true,
    },
    {
      type: "string",
      label: "Note card",
      name: "heroNote",
    },
    {
      type: "string",
      label: "About heading",
      name: "aboutHeading",
      required: true,
    },
    {
      type: "string",
      label: "About text",
      name: "aboutBody",
      ui: { component: "textarea" },
      required: true,
    },
  ],
};

export default Home;
