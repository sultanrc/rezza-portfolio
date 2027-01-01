import {type SchemaTypeDefinition} from 'sanity'

import {experienceType} from './experienceType'
import {profileType} from './profileType'
import {projectType} from './projectType'
import {skillType} from './skillType'

export const schema: {types: SchemaTypeDefinition[]} = {
  types: [profileType, experienceType, skillType, projectType],
}
