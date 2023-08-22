import { isArray } from './misc.js'
import { VideoChapterUpdate } from '@peertube/peertube-models'
import { Unpacked } from '@peertube/peertube-typescript-utils'
import { CONSTRAINTS_FIELDS } from '@server/initializers/constants.js'
import validator from 'validator'

export function areVideoChaptersValid (value: any) {
  return isArray(value) && value.every(v => isVideoChapterValid(v))
}

export function isVideoChapterValid (value: Unpacked<VideoChapterUpdate['chapters']>) {
  return isVideoChapterTimecodeValid(value.timecode) && isVideoChapterTitleValid(value.title)
}

export function isVideoChapterTitleValid (value: any) {
  return validator.default.isLength(value + '', CONSTRAINTS_FIELDS.VIDEO_CHAPTERS.TITLE)
}

export function isVideoChapterTimecodeValid (value: any) {
  return validator.default.isInt(value + '', { min: 0 })
}
