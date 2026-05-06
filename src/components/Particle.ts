import { Circle, CircleProps, initial, signal, vector2Signal } from '@motion-canvas/2d'
import { createSignal, PossibleVector2, Signal, SignalValue, SimpleSignal, Vector2, Vector2Signal } from '@motion-canvas/core'

export interface ParticleProps extends CircleProps {
  velocity?: SignalValue<Vector2>
}

export class Particle extends Circle {
  @signal()
  public declare readonly velocity: Vector2Signal<this>
  
  constructor(props: ParticleProps) {
    super(props)
  }
}