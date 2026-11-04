export const projectSchema = {
  name: 'project',
  title: 'Portfolio Project',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Project Title',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'category',
      title: 'Category ID',
      type: 'string',
      options: {
        list: [
          { title: 'Hardscaping & Patios', value: 'hardscaping' },
          { title: 'Landscape Lighting', value: 'lighting' },
          { title: 'Turf & Lawn Care', value: 'lawn-care' },
          { title: 'Drainage Systems', value: 'drainage' },
        ],
      },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'location',
      title: 'Location (e.g., North Raleigh, NC)',
      type: 'string',
    },
    {
      name: 'description',
      title: 'Project Description',
      type: 'text',
      rows: 4,
    },
    {
      name: 'mainImage',
      title: 'Featured Image',
      type: 'image',
      options: {
        hotspot: true, // Enables focal-point cropping for mobile
      },
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Alternative Text for SEO',
        },
      ],
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'gallery',
      title: 'Gallery Images',
      type: 'array',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [{ name: 'alt', type: 'string', title: 'Alt Text' }],
        },
      ],
    },
    {
      name: 'completionDate',
      title: 'Completion Date',
      type: 'date',
    },
  ],
};