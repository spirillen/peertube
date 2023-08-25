import videojs from 'video.js'
import { ChaptersOptions } from '../../types'
import { VideoChapter } from '@peertube/peertube-models'

const Plugin = videojs.getPlugin('plugin')

class ChaptersPlugin extends Plugin {
  private chapters: VideoChapter[] = []

  constructor (player: videojs.Player, options: videojs.ComponentOptions & ChaptersOptions) {
    super(player, options)

    this.chapters = options.chapters

    this.player.ready(() => {
      player.addClass('vjs-chapters')
    })
  }

  getChapter (timecode: number) {
    if (this.chapters.length !== 0) {
      for (let i = this.chapters.length - 1; i >= 0; i--) {
        const chapter = this.chapters[i]

        if (chapter.timecode <= timecode) {
          this.player.addClass('has-chapter')

          return chapter.title
        }
      }
    }

    this.player.removeClass('has-chapter')

    return ''
  }
}

videojs.registerPlugin('chapters', ChaptersPlugin)

export { ChaptersPlugin }
