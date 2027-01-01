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

// One resident's Brain Snacks, published or not (used by Brain Snacks → By Resident)
const snacksForResident = (S: StructureBuilder) => (residentId: string) =>
  S.documentList()
    .title('Brain Snacks')
    // resident is a single ref, so a plain == works
    .filter('_type == "brainSnack" && resident._ref == $residentId')
    .params({residentId})
    .schemaType('brainSnack')

export const structure = (S: StructureBuilder, context: StructureResolverContext) =>
  S.list()
    .title('Content')
    .items([
      // Site: the big overarching stuff, grouped into one folder
      S.listItem()
        .title('Site')
        .id('site')
        .child(
          S.list()
            .title('Site')
            .items([
              S.listItem()
                .title('World Settings')
                .id('world')
                .child(S.document().schemaType('world').documentId('world')),
              S.listItem()
                .title('Site Nav')
                .id('siteNav')
                .child(S.document().schemaType('siteNav').documentId('siteNav')),
              S.documentTypeListItem('page').title('Pages'),
              S.listItem()
                .title('Not Found')
                .id('notFound')
                .child(S.document().schemaType('notFound').documentId('notFound')),
            ]),
        ),
      S.divider(),

      // Characters: everyone who lives in (or visits) Betwixt, plus clubs
      S.listItem()
        .title('Characters')
        .id('characters')
        .child(
          S.list()
            .title('Characters')
            .items([
              S.listItem()
                .title('Residents')
                .id('residents')
                .child(
                  S.list()
                    .title('Residents')
                    .items([
                      // Regular residents only: sidekicks and visitors have their own folders.
                      // "today" matches the site's TODAY() helper (UTC date),
                      // built when the list opens so it never goes stale.
                      S.listItem()
                        .title('Published')
                        .id('residentsPublished')
                        .child(() =>
                          S.documentList()
                            .title('Published')
                            .filter(
                              '_type == "resident" && (!defined(residentType) || residentType == "resident") && defined(date) && date <= $today',
                            )
                            .params({today: new Date().toISOString().split('T')[0]})
                            .schemaType('resident'),
                        ),
                      S.listItem()
                        .title('Unpublished')
                        .id('residentsUnpublished')
                        .child(() =>
                          S.documentList()
                            .title('Unpublished')
                            .filter(
                              '_type == "resident" && (!defined(residentType) || residentType == "resident") && (!defined(date) || date > $today)',
                            )
                            .params({today: new Date().toISOString().split('T')[0]})
                            .schemaType('resident'),
                        ),
                    ]),
                ),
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
              S.documentTypeListItem('club').title('Clubs'),
            ]),
        ),

      // Features: interactive bits on the site
      S.listItem()
        .title('Features')
        .id('features')
        .child(
          S.list()
            .title('Features')
            .items([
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
                      S.documentTypeListItem('snackSubject').title('Subjects'),
                      S.documentTypeListItem('snackArt').title('Snack Art'),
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
                                      .filter(
                                        '_type == "brainSnack" && $subjectId in subjects[]._ref',
                                      )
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
                          // Split residents by their own `date` gate (same rule as the site),
                          // then clicking a resident lists all of their snacks, published or not
                          S.list()
                            .title('By Resident')
                            .items([
                              S.listItem()
                                .title('Published')
                                .id('snackResidentsPublished')
                                .child(() =>
                                  S.documentList()
                                    .title('Published')
                                    .filter(
                                      '_type == "resident" && defined(date) && date <= $today',
                                    )
                                    .params({today: new Date().toISOString().split('T')[0]})
                                    .schemaType('resident')
                                    .child(snacksForResident(S)),
                                ),
                              S.listItem()
                                .title('Unpublished')
                                .id('snackResidentsUnpublished')
                                .child(() =>
                                  S.documentList()
                                    .title('Unpublished')
                                    .filter(
                                      '_type == "resident" && (!defined(date) || date > $today)',
                                    )
                                    .params({today: new Date().toISOString().split('T')[0]})
                                    .schemaType('resident')
                                    .child(snacksForResident(S)),
                                ),
                            ]),
                        ),
                      S.divider(),
                      S.listItem()
                        .title(`All Brain Snacks (${counts.all})`)
                        .id('all')
                        .child(S.documentTypeList('brainSnack')),
                      S.divider(),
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
                            .initialValueTemplates(
                              S.initialValueTemplateItem('snack-multipleChoice'),
                            ),
                        ),
                      S.listItem()
                        .title(`Fill in the Blank (${counts.fillInTheBlank})`)
                        .id('fillInTheBlank')
                        .child(
                          S.documentList()
                            .title('Fill in the Blank')
                            .filter('_type == "brainSnack" && snackType == "fillInTheBlank"')
                            .schemaType('brainSnack')
                            .initialValueTemplates(
                              S.initialValueTemplateItem('snack-fillInTheBlank'),
                            ),
                        ),
                      S.listItem()
                        .title(`Word of the Day (${counts.wordOfTheDay})`)
                        .id('wordOfTheDay')
                        .child(
                          S.documentList()
                            .title('Word of the Day')
                            .filter('_type == "brainSnack" && snackType == "wordOfTheDay"')
                            .schemaType('brainSnack')
                            .initialValueTemplates(
                              S.initialValueTemplateItem('snack-wordOfTheDay'),
                            ),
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
                    ])
                }),
              S.listItem()
                .title('Pop Quizzes')
                .id('popQuizzes')
                .child(
                  S.list()
                    .title('Pop Quizzes')
                    .items([
                      S.documentTypeListItem('popQuiz').title('Quizzes'),
                      S.documentTypeListItem('scoreReaction').title('Score Reactions'),
                    ]),
                ),
              S.documentTypeListItem('heroFeature').title('Hero Features'),
            ]),
        ),

      // Media: songs, clips, and videos
      S.listItem()
        .title('Media')
        .id('media')
        .child(
          S.list()
            .title('Media')
            .items([
              S.documentTypeListItem('themeSong').title('Theme Songs'),
              S.documentTypeListItem('commClip').title('Comm Clips'),
              S.documentTypeListItem('video').title('Videos'),
            ]),
        ),

      // Locations: the places in Betwixt
      S.listItem()
        .title('Locations')
        .id('locations')
        .child(
          S.list()
            .title('Locations')
            .items([
              S.documentTypeListItem('region').title('Regions'),
              S.listItem()
                .title('Hoods')
                .id('hoods')
                .child(
                  S.list()
                    .title('Hoods')
                    .items([
                      // Same date gate as Residents: "today" matches the site's TODAY() helper
                      S.listItem()
                        .title('Published')
                        .id('hoodsPublished')
                        .child(() =>
                          S.documentList()
                            .title('Published')
                            .filter('_type == "neighborhood" && defined(date) && date <= $today')
                            .params({today: new Date().toISOString().split('T')[0]})
                            .schemaType('neighborhood'),
                        ),
                      S.listItem()
                        .title('Unpublished')
                        .id('hoodsUnpublished')
                        .child(() =>
                          S.documentList()
                            .title('Unpublished')
                            .filter('_type == "neighborhood" && (!defined(date) || date > $today)')
                            .params({today: new Date().toISOString().split('T')[0]})
                            .schemaType('neighborhood'),
                        ),
                    ]),
                ),
              S.listItem()
                .title('Hood Map')
                .id('hoodMap')
                .child(S.document().schemaType('hoodMap').documentId('hoodMap')),
            ]),
        ),

      ...S.documentTypeListItems().filter(
        (item) =>
          item.getId() !== 'world' &&
          item.getId() !== 'notFound' &&
          item.getId() !== 'hoodMap' &&
          item.getId() !== 'siteNav' &&
          item.getId() !== 'page' &&
          item.getId() !== 'resident' &&
          item.getId() !== 'club' &&
          item.getId() !== 'region' &&
          item.getId() !== 'neighborhood' &&
          item.getId() !== 'themeSong' &&
          item.getId() !== 'commClip' &&
          item.getId() !== 'video' &&
          item.getId() !== 'snackSubject' &&
          item.getId() !== 'snackArt' &&
          item.getId() !== 'popQuiz' &&
          item.getId() !== 'scoreReaction' &&
          item.getId() !== 'heroFeature' &&
          item.getId() !== 'brainSnack',
      ),
    ])
