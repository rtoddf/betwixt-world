import {defineField, defineType} from 'sanity'
import {slotsField} from './slots'

export const resident = defineType({
  name: 'resident',
  title: 'Resident',
  type: 'document',
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'copy', title: 'Copy'},
    {name: 'images', title: 'Images & Colors'},
    {name: 'audio', title: 'Audio'},
    {name: 'slots', title: 'Slots'},
    {name: 'sales', title: 'Sales, Social & Meta'},
  ],
  fieldsets: [
    {name: 'audioPage', title: 'Resident Page', options: {collapsible: true, collapsed: true}},
    {name: 'audioCard', title: 'Resident Card', options: {collapsible: true, collapsed: true}},
    {name: 'brainSnacks', title: 'Brain Snacks', options: {collapsible: true, collapsed: true}},
    {name: 'hero', title: 'Hero', options: {collapsible: true, collapsed: true}},
    {
      name: 'audioInstagram',
      title: 'Resident Instagram',
      options: {collapsible: true, collapsed: true},
    },
    {name: 'audioExtras', title: 'Resident Extras', options: {collapsible: true, collapsed: true}},
  ],
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      group: 'content',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'name',
        maxLength: 96,
      },
      group: 'content',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'residentType',
      title: 'Resident Type',
      type: 'string',
      options: {
        list: [
          {title: 'Resident', value: 'resident'},
          {title: 'Sidekick', value: 'sidekick'},
          {title: 'Visitor', value: 'visitor'},
        ],
      },
      initialValue: 'resident',
      group: 'content',
    }),
    defineField({
      name: 'residentHost',
      title: 'Resident Host',
      type: 'reference',
      to: [{type: 'resident'}],
      options: {
        filter: '!defined(residentType) || residentType == "resident"',
      },
      // initialValue: 'resident',
      hidden: ({document}) =>
        document?.residentType != 'sidekick' && document?.residentType != 'visitor',
      group: 'content',
    }),
    defineField({
      name: 'pronunciation',
      title: 'Pronunciation',
      // Localized: internationalizedArrayString renders one input per
      // language (English/Spanish) instead of a single plain string.
      // Registered in sanity.config.ts's internationalizedArray plugin.
      type: 'internationalizedArrayString',
      group: 'content',
    }),
    defineField({
      name: 'tag',
      title: 'Tag',
      type: 'internationalizedArrayString',
      group: 'content',
    }),
    defineField({
      name: 'tagOverride',
      title: 'Big Kids override for tag',
      type: 'internationalizedArrayString',
      description: 'This to override the tag field in the Big Kids feature if needed',
      group: 'content',
    }),
    defineField({
      name: 'heritage',
      title: 'Heritage',
      type: 'string',

      group: 'content',
    }),
    defineField({
      name: 'pronouns',
      title: 'Pronouns',
      type: 'string',
      options: {
        list: [
          {title: 'He/Him', value: 'he/him'},
          {title: 'She/Her', value: 'she/her'},
          {title: 'They/Them', value: 'they/them'},
        ],
      },
      validation: (Rule) => Rule.required(),
      group: 'content',
    }),
    defineField({
      name: 'age',
      title: 'Age',
      type: 'string',
      group: 'content',
    }),
    defineField({
      name: 'hood',
      title: 'Hood',
      type: 'reference',
      to: [{type: 'neighborhood'}],
      group: 'content',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'regions',
      title: 'Regions',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'region'}]}],
      group: 'content',
      validation: (Rule) => Rule.max(2).error('You can add a maximum of 2 regions.'),
    }),
    defineField({
      name: 'date',
      title: 'Date Moved In',
      type: 'date',
      group: 'content',
    }),
    defineField({
      name: 'dateLeaving',
      title: 'Date Leaving',
      type: 'date',
      hidden: ({document}) => document?.residentType != 'visitor',
      group: 'content',
    }),
    defineField({
      name: 'quote',
      title: 'Quote',
      type: 'internationalizedArrayString',
      group: 'copy',
    }),
    defineField({
      name: 'etymology',
      title: 'Etymology Copy',
      // internationalizedArrayBlockContent matches the 'blockContent' shape
      // registered in sanity.config.ts. No 'of' here — the plugin-generated
      // type already fully defines the field, unlike the plain array type
      // this replaced.
      type: 'internationalizedArrayBlockContent',
      group: 'copy',
    }),
    defineField({
      name: 'miniBio',
      title: 'Mini Bio Copy',
      // internationalizedArrayText, not ...String, because miniBio was a
      // multi-line 'text' field, not a single-line 'string'.
      type: 'internationalizedArrayText',
      group: 'copy',
    }),
    defineField({
      name: 'shortBio',
      title: 'Concept Copy',
      // internationalizedArrayBlockContent matches the 'blockContent' shape
      // registered in sanity.config.ts. No 'of' here — the plugin-generated
      // type already fully defines the field, unlike the plain array type
      // this replaced.
      type: 'internationalizedArrayBlockContent',
      group: 'copy',
    }),
    defineField({
      name: 'djColor',
      title: 'DJ Color - Hex Value',
      type: 'color',
      group: 'images',
    }),

    defineField({
      name: 'stamp',
      title: 'Stamp',
      type: 'image',
      options: {accept: '.svg'},
      group: 'images',
    }),
    defineField({
      name: 'image',
      title: 'SVG Image',
      type: 'image',
      options: {
        accept: '.svg',
        hotspot: true,
      },
      group: 'images',
    }),
    defineField({
      name: 'imageInactive',
      title: 'Inactive SVG Image',
      type: 'image',
      options: {
        accept: '.svg',
        hotspot: true,
      },
      group: 'images',
    }),
    defineField({
      name: 'imageNoBg',
      title: 'SVG Image - No Background',
      type: 'image',
      options: {
        accept: '.svg',
        hotspot: true,
      },
      group: 'images',
    }),
    defineField({
      name: 'imagePng',
      title: 'PNG Image',
      type: 'image',
      options: {
        accept: '.png',
        hotspot: true,
      },
      group: 'images',
      description: 'Do the hotspot and crop',
    }),
    defineField({
      name: 'imagePngInactive',
      title: 'Inactive PNG Image',
      type: 'image',
      options: {
        accept: '.png',
        hotspot: true,
      },
      group: 'images',
      description: 'Do the hotspot and crop',
    }),
    defineField({
      name: 'imageTetherComm',
      title: 'TetherComm Image',
      type: 'image',
      options: {
        accept: '.svg',
        hotspot: true,
      },
      group: 'images',
    }),
    defineField({
      name: 'voiceFile',
      title: 'File for Resident Page',
      type: 'file',
      options: {accept: '.mp3'},
      group: 'audio',
      fieldset: 'audioPage',
    }),
    defineField({
      name: 'voiceScript',
      title: 'Script for Resident Page',
      type: 'text',
      group: 'audio',
      fieldset: 'audioPage',
    }),
    defineField({
      name: 'voiceAudioCaptions',
      title: 'Resident Page Audio Captions',
      type: 'file',
      options: {accept: '.vtt'},
      group: 'audio',
      fieldset: 'audioPage',
    }),

    defineField({
      name: 'voiceFileCard',
      title: 'File for Resident Card',
      type: 'file',
      options: {accept: '.mp3'},
      group: 'audio',
      fieldset: 'audioCard',
    }),
    defineField({
      name: 'voiceScriptCard',
      title: 'Script for Resident Card',
      type: 'text',
      group: 'audio',
      fieldset: 'audioCard',
    }),
    defineField({
      name: 'voiceScriptCardCaptions',
      title: 'Resident Card Audio Captions',
      type: 'file',
      options: {accept: '.vtt'},
      group: 'audio',
      fieldset: 'audioCard',
    }),

    defineField({
      name: 'secondaryLanguage',
      title: 'Secondary Language',
      type: 'string',
      options: {
        list: [
          {title: 'Spanish', value: 'es'},
          {title: 'Italian', value: 'it'},
        ],
      },
      group: 'audio',
      fieldset: 'audioCard',
    }),
    defineField({
      name: 'voiceFileCardLanguage',
      title: 'File for Resident Card - secondary',
      type: 'file',
      options: {accept: '.mp3'},
      group: 'audio',
      fieldset: 'audioCard',
      hidden: ({document}) => document?.secondaryLanguage == undefined,
    }),
    defineField({
      name: 'voiceScriptCardLanguage',
      title: 'Script for Resident Card - secondary',
      type: 'text',
      group: 'audio',
      fieldset: 'audioCard',
      hidden: ({document}) => document?.secondaryLanguage == undefined,
    }),
    defineField({
      name: 'voiceScriptCardCaptionsLanguage',
      title: 'Resident Card Audio Captions - secondary',
      type: 'file',
      options: {accept: '.vtt'},
      group: 'audio',
      fieldset: 'audioCard',
      hidden: ({document}) => document?.secondaryLanguage == undefined,
    }),

    defineField({
      name: 'voiceFileHero',
      title: 'File for Hero',
      type: 'file',
      options: {accept: '.mp3'},
      group: 'audio',
      fieldset: 'hero',
    }),
    defineField({
      name: 'voiceFileHeroCaptions',
      title: 'Hero Audio Captions',
      type: 'file',
      options: {accept: '.vtt'},
      group: 'audio',
      fieldset: 'hero',
    }),

    defineField({
      name: 'voiceFileBrainSnackCorrect',
      title: 'File for Brain Snack Correct',
      type: 'file',
      options: {accept: '.mp3'},
      group: 'audio',
      fieldset: 'brainSnacks',
    }),
    defineField({
      name: 'textBrainSnackCorrect',
      title: 'Text for Brain Snack Correct',
      type: 'array',
      of: [{type: 'block'}],
      group: 'audio',
      fieldset: 'brainSnacks',
    }),
    defineField({
      name: 'voiceFileBrainSnackIncorrect',
      title: 'File for Brain Snack Incorrect',
      type: 'file',
      options: {accept: '.mp3'},
      group: 'audio',
      fieldset: 'brainSnacks',
    }),
    defineField({
      name: 'textBrainSnackIncorrect',
      title: 'Text for Brain Snack Incorrect',
      type: 'array',
      of: [{type: 'block'}],
      group: 'audio',
      fieldset: 'brainSnacks',
    }),

    defineField({
      name: 'voiceFileInstagram',
      title: 'File for Resident Instagram',
      type: 'file',
      options: {accept: '.mp3'},
      group: 'audio',
      fieldset: 'audioInstagram',
    }),
    defineField({
      name: 'voiceScriptInstagram',
      title: 'Script for Resident Instagram',
      type: 'text',
      group: 'audio',
      fieldset: 'audioInstagram',
    }),

    defineField({
      name: 'voiceId',
      title: 'Id For Voice',
      type: 'string',
      group: 'audio',
      fieldset: 'audioExtras',
    }),
    defineField({
      name: 'voicePrompt',
      title: 'Prompt For Voice',
      type: 'text',
      group: 'audio',
      fieldset: 'audioExtras',
    }),
    defineField({
      name: 'shareText',
      title: 'Share Text',
      type: 'internationalizedArrayString',
      group: 'sales',
    }),
    defineField({
      name: 'etsyMug',
      title: 'Etsy Mug',
      type: 'array',
      of: [{type: 'block'}],
      group: 'sales',
    }),
    defineField({
      name: 'etsyTee',
      title: 'Etsy Tee',
      type: 'array',
      of: [{type: 'block'}],
      group: 'sales',
    }),
    defineField({
      name: 'etsyHoodie',
      title: 'Etsy Hoodie',
      type: 'array',
      of: [{type: 'block'}],
      group: 'sales',
    }),
    defineField({
      name: 'pinterestCharacter',
      title: 'Pinterest Character',
      type: 'array',
      of: [{type: 'block'}],
      group: 'sales',
    }),
    slotsField,
  ],
  preview: {
    // plain object, sibling of fields
    select: {
      // select is also an object
      name: 'name', // your key: 'field path'
      media: 'stamp',
      type: 'residentType',
      hostName: 'residentHost.name', // dot path follows the reference to the host's name
    },
    prepare({name, media, type, hostName}) {
      // destructure your select keys
      // build the subtitle from the type
      const subtitle =
        type === 'sidekick'
          ? `Sidekick of ${hostName}`
          : type === 'visitor'
            ? `Visiting ${hostName}`
            : undefined // residents: no subtitle

      return {
        title: name,
        subtitle, // shorthand for subtitle: subtitle
        media,
      }
    },
  },
})
