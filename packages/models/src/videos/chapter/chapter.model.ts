export interface VideoChapter {
  timecode: number
  title: string
}

export interface VideoChapters {
  chapters: VideoChapter[]
}
