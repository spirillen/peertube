import express from 'express'
import { body } from 'express-validator'
import { UserRight } from '@peertube/peertube-models'
import { cleanUpReqFiles } from '../../../helpers/express-utils.js'
import {
  areValidationErrors, checkUserCanManageVideo, doesVideoExist,
  isValidVideoIdParam
} from '../shared/index.js'
import { areVideoChaptersValid } from '@server/helpers/custom-validators/video-chapters.js'

export const updateVideoChaptersValidator = [
  isValidVideoIdParam('videoId'),

  body('chapters')
    .custom(areVideoChaptersValid),

  async (req: express.Request, res: express.Response, next: express.NextFunction) => {
    if (areValidationErrors(req, res)) return cleanUpReqFiles(req)
    if (!await doesVideoExist(req.params.videoId, res)) return cleanUpReqFiles(req)

    // Check if the user who did the request is able to update video chapters (same right as updating the video)
    const user = res.locals.oauth.token.User
    if (!checkUserCanManageVideo(user, res.locals.videoAll, UserRight.UPDATE_ANY_VIDEO, res)) return cleanUpReqFiles(req)

    return next()
  }
]
