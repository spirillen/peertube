/* eslint-disable @typescript-eslint/no-unused-expressions,@typescript-eslint/require-await */

import { wait } from '@peertube/peertube-core-utils'
import { VideoCreateResult } from '@peertube/peertube-models'
import {
  cleanupTests,
  createMultipleServers,
  doubleFollow, PeerTubeServer, setAccessTokensToServers,
  setDefaultVideoChannel,
  waitJobs
} from '@peertube/peertube-server-commands'
import { expect } from 'chai'

describe('Test video chapters', function () {
  let servers: PeerTubeServer[]

  let video: VideoCreateResult

  before(async function () {
    this.timeout(120000)

    servers = await createMultipleServers(2)
    await setAccessTokensToServers(servers)
    await setDefaultVideoChannel(servers)

    await doubleFollow(servers[0], servers[1])

    video = await servers[0].videos.quickUpload({ name: 'video' })
    await waitJobs(servers)
  })

  it('Should not have chapters', async function () {
    for (const server of servers) {
      const { chapters } = await server.chapters.list({ videoId: video.uuid })

      expect(chapters).to.deep.equal([])
    }
  })

  it('Should set chaptets', async function () {
    // AP cache invalidation
    await wait(1000)

    await servers[0].chapters.update({
      videoId: video.uuid,
      chapters: [
        { title: 'chapter 1', timecode: 45 },
        { title: 'chapter 2', timecode: 58 }
      ]
    })
    await waitJobs(servers)

    for (const server of servers) {
      const { chapters } = await server.chapters.list({ videoId: video.uuid })

      expect(chapters).to.deep.equal([
        { title: 'chapter 1', timecode: 45 },
        { title: 'chapter 2', timecode: 58 }
      ])
    }
  })

  it('Should add new chapters', async function () {
    // AP cache invalidation
    await wait(1000)

    await servers[0].chapters.update({
      videoId: video.uuid,
      chapters: [
        { title: 'chapter 1', timecode: 45 },
        { title: 'chapter 2', timecode: 46 },
        { title: 'chapter 3', timecode: 58 }
      ]
    })
    await waitJobs(servers)

    for (const server of servers) {
      const { chapters } = await server.chapters.list({ videoId: video.uuid })

      expect(chapters).to.deep.equal([
        { title: 'chapter 1', timecode: 45 },
        { title: 'chapter 2', timecode: 46 },
        { title: 'chapter 3', timecode: 58 }
      ])
    }
  })

  it('Should delete all chapters', async function () {
    // AP cache invalidation
    await wait(1000)

    await servers[0].chapters.update({ videoId: video.uuid, chapters: [] })
    await waitJobs(servers)

    for (const server of servers) {
      const { chapters } = await server.chapters.list({ videoId: video.uuid })

      expect(chapters).to.deep.equal([])
    }
  })

  after(async function () {
    await cleanupTests(servers)
  })
})
