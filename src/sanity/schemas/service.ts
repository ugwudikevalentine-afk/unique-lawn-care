export const serviceSchema = {
  name: 'service',
  title: 'Service',
  type: 'document',
  fields: [
    {
      name: 'id',
      title: 'Service Identifier',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'title',
      title: 'Service Title',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'shortDescription',
      title: 'Short Description',
      type: 'text',
      rows: 2,
    },
    {
      name: 'fullDescription',
      title: 'Full Description',
      type: 'text',
      rows: 5,
    },
    {
      name: 'icon',
      title: 'Icon Name',
      type: 'string',
      description: 'Lucide icon identifier, e.g. Shovel, Sun, Sparkles',
    },
    {
      name: 'image',
      title: 'Header Image',
      type: 'image',
      options: { hotspot: true },
      fields: [{ name: 'alt', type: 'string', title: 'Alt Text' }],
    },
    {
      name: 'features',
      title: 'Bullet Points / Features',
      type: 'array',
      of: [{ type: 'string' }],
    },
  ],
};