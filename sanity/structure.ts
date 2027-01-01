import {UserIcon} from '@sanity/icons/User'
import type {StructureResolver} from 'sanity/structure'

const SINGLETON_TYPES = ['profile']

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Profile')
        .id('profile')
        .icon(UserIcon)
        .child(S.document().schemaType('profile').documentId('profile').title('Profile')),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (listItem) => !SINGLETON_TYPES.includes(listItem.getId() ?? ''),
      ),
    ])
