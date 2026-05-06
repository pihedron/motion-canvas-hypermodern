import GRID_SHADER from '../shaders/grid.glsl'

import {
  Rect,
  RectProps,
  colorSignal,
  initial,
  signal,
} from '@motion-canvas/2d'
import { Color, ColorSignal, Signal, SignalValue } from '@motion-canvas/core'

export interface GridBackgroundProps extends RectProps {
  gridColor?: SignalValue<Color>
  backgroundColor?: SignalValue<Color>
  gridSpacing?: SignalValue<number>
  density?: SignalValue<number>
  thickness?: SignalValue<number>
  time?: SignalValue<number>
  stagger?: SignalValue<number>
  lineStagger?: SignalValue<number>
  opac?: SignalValue<number>
}

export class GridBackground extends Rect {
  @initial('#ffffff')
  @colorSignal()
  public declare readonly gridColor: ColorSignal<this>

  @initial('#000000')
  @colorSignal()
  public declare readonly backgroundColor: ColorSignal<this>

  /*
    do not change Signal<number, number> to Signal<number, this>
  */

  @initial(50)
  @signal()
  public declare readonly gridSpacing: Signal<number, number>

  @initial(1)
  @signal()
  public declare readonly density: Signal<number, number>

  @initial(2)
  @signal()
  public declare readonly thickness: Signal<number, number>

  @initial(0)
  @signal()
  public declare readonly time: Signal<number, number>

  @initial(0.2)
  @signal()
  public declare readonly stagger: Signal<number, number>

  @initial(0.05)
  @signal()
  public declare readonly lineStagger: Signal<number, number>

  @initial(1)
  @signal()
  public declare readonly opac: Signal<number, number>

  public constructor(props: GridBackgroundProps = {}) {
    super({
      size: '100%',
      ...props,
    })

    this.shaders({
      fragment: GRID_SHADER,
      uniforms: {
        u_gridColor: this.gridColor,
        u_backgroundColor: this.backgroundColor,
        u_gridSpacing: () => this.gridSpacing() / this.density(),
        u_lineWidth: this.thickness,
        u_time: this.time,
        u_stagger: this.stagger,
        u_lineStagger: this.lineStagger,
        u_opacity: this.opac,
        u_resolution: [this.width(), this.height()],
      },
    })
  }

  /**
   * Calculate the actual animation duration needed for the grid to fully complete.
   * Since the shader normalizes time to [0, 1], this tells you what the real-world
   * duration is based on current parameters.
   * 
   * Example: If this returns 1.5, then bg.time(1.5, 1) will show the complete grid
   * at the end of the animation.
   */
  public calculateAnimationDuration(): number {
    const spacing = this.gridSpacing() / this.density()
    const numVerticalLines = this.width() / spacing
    const numHorizontalLines = this.height() / spacing
    const totalAnimationTime =
      (numVerticalLines + numHorizontalLines) * this.lineStagger() + this.stagger()
    return totalAnimationTime
  }
}
