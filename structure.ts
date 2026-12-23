import {type StructureBuilder, type StructureResolverContext} from 'sanity/structure'

// Shape of the counts query used by the Brain Snacks folder
type SnackCounts = {
  all: number
  trueFalse: number
  multipleChoice: number
  fillInTheBlank: number
  wordOfTheDay: number
  info: number
  subjects: {_id: string; name: string; count: number}[]
}

// One round trip for every number in the folder. The "drafts" perspective
// merges drafts over published docs, so counts match what the lists show.
const snackCountsQuery = `{
  "all": count(*[_type == "brainSnack"]),
  "trueFalse": count(*[_type == "brainSnack" && snackType == "trueFalse"]),
  "multipleChoice": count(*[_type == "brainSnack" && snackType == "multipleChoice"]),
  "fillInTheBlank": count(*[_type == "brainSnack" && snackType == "fillInTheBlank"]),
  "wordOfTheDay": count(*[_type == "brainSnack" && snackType == "wordOfTheDay"]),
  "info": count(*[_type == "brainSnack" && snackType == "info"]),
  "subjects": *[_type == "snackSubject"] | order(name asc) {
    _id,
    name,
    "count": count(*[_type == "brainSnack" && references(^._id)])
  }
}`

export const structure = (S: StructureBuilder, context: StructureResolverContext) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('World Settings')
        .id('world')
        .child(S.document().schemaType('world').documentId('world')),
      S.listItem()
        .title('Not Found')
        .id('notFound')
        .child(S.document().schemaType('notFound').documentId('notFound')),
      S.listItem()
        .title('Hood Map')
        .id('hoodMap')
        .child(S.document().schemaType('hoodMap').documentId('hoodMap')),
      S.listItem()
        .title('Site Nav')
        .id('siteNav')
        .child(S.document().schemaType('siteNav').documentId('siteNav')),
      S.divider(),

      S.listItem()
        .title('Sidekicks')
        .id('sidekicks')
        .child(
          S.documentList()
            .title('Sidekicks')
            .filter('_type == "resident" && residentType == "sidekick"')
            .schemaType('resident')
            .initialValueTemplates(S.initialValueTemplateItem('resident-sidekick')),
        ),

      S.listItem()
        .title('Visitors')
        .id('visitors')
        .child(
          S.documentList()
            .title('Visitors')
            .filter('_type == "resident" && residentType == "visitor"')
            .schemaType('resident')
            .initialValueTemplates(S.initialValueTemplateItem('resident-visitor')),
        ),

      S.listItem()
        .title('Brain Snacks')
        .id('snacks')
        // async: fetches fresh counts each time the folder opens
        .child(async () => {
          const counts = await context
            .getClient({apiVersion: '2025-02-19'})
            .withConfig({perspective: 'drafts'})
            .fetch<SnackCounts>(snackCountsQuery)

          return S.list()
            .title('Brain Snacks')
            .items([
              S.listItem()
                .title(`All Brain Snacks (${counts.all})`)
                .id('all')
                .child(S.documentTypeList('brainSnack')),
              S.listItem()
                .title(`True/False (${counts.trueFalse})`)
                .id('tf')
                .child(
                  S.documentList()
                    .title('True/False')
                    .filter('_type == "brainSnack" && snackType == "trueFalse"')
                    .schemaType('brainSnack')
                    .initialValueTemplates(S.initialValueTemplateItem('snack-trueFalse')),
                ),
              S.listItem()
                .title(`Multiple Choice (${counts.multipleChoice})`)
                .id('multipleChoice')
                .child(
                  S.documentList()
                    .title('Multiple Choice')
                    .filter('_type == "brainSnack" && snackType == "multipleChoice"')
                    .schemaType('brainSnack')
                    .initialValueTemplates(S.initialValueTemplateItem('snack-multipleChoice')),
                ),
              S.listItem()
                .title(`Fill in the Blank (${counts.fillInTheBlank})`)
                .id('fillInTheBlank')
                .child(
                  S.documentList()
                    .title('Fill in the Blank')
                    .filter('_type == "brainSnack" && snackType == "fillInTheBlank"')
                    .schemaType('brainSnack')
                    .initialValueTemplates(S.initialValueTemplateItem('snack-fillInTheBlank')),
                ),
              S.listItem()
                .title(`Word of the Day (${counts.wordOfTheDay})`)
                .id('wordOfTheDay')
                .child(
                  S.documentList()
                    .title('Word of the Day')
                    .filter('_type == "brainSnack" && snackType == "wordOfTheDay"')
                    .schemaType('brainSnack')
                    .initialValueTemplates(S.initialValueTemplateItem('snack-wordOfTheDay')),
                ),
              S.listItem()
                .title(`Info (${counts.info})`)
                .id('info')
                .child(
                  S.documentList()
                    .title('Info')
                    .filter('_type == "brainSnack" && snackType == "info"')
                    .schemaType('brainSnack')
                    .initialValueTemplates(S.initialValueTemplateItem('snack-info')),
                ),
              S.divider(),
              S.listItem()
                .title('By Subject')
                .id('bySubject')
                .child(
                  // One item per subject, built from the counts query
                  S.list()
                    .title('Subjects')
                    .items(
                      counts.subjects.map((subject) =>
                        S.listItem()
                          .title(`${subject.name} (${subject.count})`)
                          .id(subject._id)
                          .child(
                            S.documentList()
                              .title(subject.name)
                              // subjects is an array of refs, so check if this id is in it
                              .filter('_type == "brainSnack" && $subjectId in subjects[]._ref')
                              .params({subjectId: subject._id})
                              .schemaType('brainSnack'),
                          ),
                      ),
                    ),
                ),
              S.listItem()
                .title('By Resident')
                .id('byResident')
                .child(
                  // Lists every resident; clicking one passes its id below
                  S.documentTypeList('resident')
                    .title('Residents')
                    .child((residentId) =>
                      S.documentList()
                        .title('Brain Snacks')
                        // resident is a single ref, so a plain == works
                        .filter('_type == "brainSnack" && resident._ref == $residentId')
                        .params({residentId})
                        .schemaType('brainSnack'),
                    ),
                ),
            ])
        }),

      ...S.documentTypeListItems().filter(
        (item) =>
          item.getId() !== 'world' &&
          item.getId() !== 'notFound' &&
          item.getId() !== 'hoodMap' &&
          item.getId() !== 'siteNav' &&
          item.getId() !== 'brainSnack',
      ),
    ])
