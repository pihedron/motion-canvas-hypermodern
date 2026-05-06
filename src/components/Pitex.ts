import {
  CanvasStyle,
  Latex,
  LatexProps,
  Path,
  PossibleCanvasStyle,
  Rect,
} from '@motion-canvas/2d'
import { all, debug, delay, TimingFunction, tween } from '@motion-canvas/core'
import { Tex, TexProps } from './Tex'

const factor = 2
const buffer = 0.25

type Leaf = Path | Rect

export function math(tex: string) {
  return tex.replaceAll('/', '\\').split(' ')
}

export function isPath(path: Path | Rect) {
  return 'data' in path
}

export interface PitexProps extends TexProps {}

export class Pitex extends Tex {
  color: CanvasStyle

  constructor(props: PitexProps) {
    super(props)

    this.color = this.fill()
  }

  getPaths() {
    return this.childAs(0)
      ?.children()
      .flatMap((part) => (part.children().length ? part.children() : part))
      .filter(
        (child) => child instanceof Path || child instanceof Rect,
      ) as Leaf[]
  }

  *write(time: number, timingFunction?: TimingFunction) {
    const paths = this.getPaths()
    const duration = time / paths.length
    const animations = []

    for (let i = 0; i < paths.length; i++) {
      paths[i].stroke(paths[i].fill()).fill(null).lineWidth(40).start(0).end(0)
      animations.push(
        delay(
          (i * duration) / factor,
          paths[i].end(1, duration, timingFunction),
        ),
        delay(
          ((i + 1) * duration) / factor,
          paths[i].fill(paths[i].stroke(), duration, timingFunction),
        ),
        delay(
          ((i + 1) * duration) / factor,
          paths[i].lineWidth(0, duration, timingFunction),
        ),
      )
    }

    yield* all(...animations)
  }

  *unwrite(time: number, timingFunction?: TimingFunction) {
    const paths = this.getPaths()
    const duration = time / paths.length
    const animations = []

    for (let i = 0; i < paths.length; i++) {
      paths[i].lineWidth(0).stroke(paths[i].fill()).start(0)
      animations.push(
        delay(
          (i * duration) / factor,
          paths[i].fill(null, duration, timingFunction),
        ),
        delay(
          (i * duration) / factor,
          paths[i].lineWidth(40, duration, timingFunction),
        ),
        delay(
          ((i + 1) * duration) / factor,
          paths[i].start(1, duration, timingFunction),
        ),
      )
    }

    yield* all(...animations)

    paths.forEach((path: Leaf) => path.fill(path.stroke()))
  }

  *edit(tex: string, time: number) {
    yield* this.tex(math(tex), time)
  }

  reset(color: PossibleCanvasStyle, time?: number) {
    const paths = this.getPaths()
    const animations = []

    console.log(paths)
    for (let i = 0; i < paths.length; i++) {
      if (time) animations.push(paths[i].fill(color, time))
      else paths[i].fill(color)
    }

    return animations
  }
}
