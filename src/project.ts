import { makeProject } from '@motion-canvas/core'
import WebCodecsExporter from 'motion-canvas-webcodecs'
import MultiTrack from 'motion-canvas-multitrack/editor-plugin'

import example from './scenes/example?scene'

import audio from './output.wav'

export default makeProject({
  scenes: [example],
  plugins: [
    WebCodecsExporter(),
    MultiTrack(),
  ],
  audio,
  experimentalFeatures: true,
})
