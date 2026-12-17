import {defineConfig, defineField, Template} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {imageHotspotArrayPlugin} from 'sanity-plugin-hotspot-array'
import {internationalizedArray} from 'sanity-plugin-internationalized-array'
import {schemaTypes} from './schemaTypes'
import {structure} from './structure'
import {colorInput} from '@sanity/color-input'

const sharedPlugins = [
  structureTool({structure}),
  visionTool(),
  imageHotspotArrayPlugin(),
  colorInput(),
  // Powers field-level translation on resident fields (quote, miniBio,
  // shortBio, tag, shareText, pronunciation — see residents.ts). Each
  // registered field type below becomes an `internationalizedArray<Type>`
  // schema type you can use in place of the plain type, e.g. 'string'
  // becomes 'internationalizedArrayString'. Add a language here whenever
  // a resident needs a third language.
  internationalizedArray({
    languages: [
      {id: 'en', title: 'English'},
      {id: 'es', title: 'Spanish'},
      {id: 'it', title: 'Italian'},
    ],
    fieldTypes: [
      'string',
      'text',
      // shortBio is Portable Text (rich text), not a plain string, so it
      // needs its own registered shape here. This mirrors shortBio's
      // current `array of block` definition in residents.ts — if you ever
      // add custom marks/styles to shortBio, mirror the change here too.
      defineField({
        name: 'blockContent',
        type: 'array',
        of: [{type: 'block'}],
      }),
    ],
  }),
]

// top of file, near sharedPlugins
// Starter docs for the "+" menu. Each one creates a resident
// with residentType already filled in.
const sharedTemplates = (prev: Template[]) => [
  ...prev, // keep Sanity's default templates
  {
    id: 'resident-sidekick', // unique id, used again later in structure.ts
    title: 'New Sidekick', // button text
    schemaType: 'resident', // which doc type it creates
    value: {residentType: 'sidekick'}, // fields to pre-fill
  },
  {
    id: 'resident-visitor', // unique id, used again later in structure.ts
    title: 'New Visitor', // button text
    schemaType: 'resident', // which doc type it creates
    value: {residentType: 'visitor'}, // fields to pre-fill
  },
  // Visitor: same shape, swap the words
  {
    id: 'snack-trueFalse', // unique id, used again later in structure.ts
    title: 'New True/False', // button text
    schemaType: 'brainSnack', // which doc type it creates
    value: {snackType: 'trueFalse'}, // fields to pre-fill
  },
  {
    id: 'snack-multipleChoice',
    title: 'New Multiple Choice',
    schemaType: 'brainSnack',
    value: {snackType: 'multipleChoice'},
  },
  {
    id: 'snack-fillInTheBlank',
    title: 'New Fill in the Blank',
    schemaType: 'brainSnack',
    value: {snackType: 'fillInTheBlank'},
  },
  {
    id: 'snack-wordOfTheDay',
    title: 'New Word of the Day',
    schemaType: 'brainSnack',
    value: {snackType: 'wordOfTheDay'},
  },
  {
    id: 'snack-info',
    title: 'New Info',
    schemaType: 'brainSnack',
    value: {snackType: 'info'},
  },
]

export default defineConfig([
  {
    name: 'sandbox',
    title: 'Betwixt - Sandbox',
    basePath: '/sandbox',

    projectId: 'cizm0hkb',
    dataset: 'staging',

    plugins: sharedPlugins,

    schema: {
      types: schemaTypes,
      templates: sharedTemplates,
    },
  },
  {
    name: 'production',
    title: 'Betwixt - Production',
    basePath: '/production',

    projectId: 'cizm0hkb',
    dataset: 'pr',

    plugins: sharedPlugins,

    schema: {
      types: schemaTypes,
      templates: sharedTemplates,
    },
  },
])
