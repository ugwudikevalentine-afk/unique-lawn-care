import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { projectId, dataset } from './src/sanity/env';
import { schemaTypes } from './src/sanity/schemas';

export default defineConfig({
  basePath: '/studio',
  name: 'oakline_studio',
  title: 'Oakline Outdoor Admin Studio',
  projectId: projectId || 'demo',
  dataset: dataset || 'production',
  plugins: [structureTool()],
  schema: {
    types: schemaTypes,
  },
});