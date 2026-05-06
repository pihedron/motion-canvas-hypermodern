/**
 * Welcome to the **hypermodern** example for Motion Canvas!
 *
 * Thank you to the people who made these things possible:
 * [Motion Canvas](https://github.com/aarthificial)
 * [Latex Tweening](https://github.com/levirs565)
 * [Pitex Animations](https://github.com/pihedron)
 * [Shiki Integration](https://github.com/skearya)
 */

// default motion-canvas imports
import { Code } from '@motion-canvas/2d/lib/components'
import { makeScene2D, useScene2D } from '@motion-canvas/2d/lib/scenes'
import {
  Circle,
  Gradient,
  Img,
  insert,
  Line,
  Node,
  Path,
  Polygon,
  Ray,
  Rect,
  SVG,
  Txt,
} from '@motion-canvas/2d'
import {
  all,
  chain,
  delay,
  loopFor,
  loopUntil,
  waitFor,
  waitUntil,
} from '@motion-canvas/core/lib/flow'

// three.js integration
import * as THREE from 'three'

// custom componnets
import { ShikiHighlighter } from '../components/Shiki'
import { math, Pitex } from '../components/Pitex'
import {
  createSignal,
  debug,
  easeInCubic,
  easeInExpo,
  easeInOutCubic,
  easeOutCubic,
  map,
  PossibleVector2,
  tween,
  Vector2,
} from '@motion-canvas/core'
import { Pihedron, Three } from '../components/Three'

// CSS fonts
import '../global.css'

// SVG
import { draw } from '../functions/draw'

import { Particle } from '../components/Particle'
import { BLUE, GREEN, RED, YELLOW } from '../theme/palette'
import { Spletters } from '../components/Spletters'

// a better code highlighter
const dart = new ShikiHighlighter({
  highlighter: {
    lang: 'dart', // more languages supported than lezer
    theme: 'tokyo-night', // you can now choose themes
  },
})

// constants
const pi = Math.PI
const e = Math.E
const tau = pi * 2

const cos = (deg: number) => Math.cos((deg / 180) * Math.PI)
const sin = (deg: number) => Math.sin((deg / 180) * Math.PI)

const fontFamily = 'Google Sans'

function title(text: string) {
  return new Txt({
    text,
    fill: 'white',
    fontFamily,
    fontSize: 64,
  })
}

let counter = 0

export default makeScene2D(function* (view) {
  counter = 0

  const obj = [
    new Particle({
      size: 100,
      fill: RED,
      position: [-1140, 200],
      velocity: new Vector2([25, -20]),
    }),
    new Particle({
      size: 200,
      fill: BLUE,
      position: [-1100, -200],
      velocity: new Vector2([20, 0]),
    }),
    new Particle({
      size: 100,
      fill: GREEN,
      position: [500, -1905],
      velocity: new Vector2([-20, 40]),
    }),
    new Particle({
      size: 50,
      fill: YELLOW,
      position: [1100, -30],
      velocity: new Vector2([-20, 0]),
    }),
  ]

  const dbg = new Txt({
    fill: 'white',
    fontSize: 64,
    y: -400,
  })

  dbg.opacity(0)

  view.add(dbg)

  obj.forEach((o) => view.add(o))

  function distance(a: Vector2, b: Vector2) {
    return Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.y - b.y, 2))
  }

  function colliding(a: Node | Particle, b: Node | Particle) {
    if (a instanceof Particle && b instanceof Particle)
      return (
        distance(a.position() as Vector2, b.position() as Vector2) <
        (a.size().x + b.size().x) / 2
      )
    return false
  }

  function mass(particle: Circle) {
    return Math.PI * (particle.size().x / 2) ** 2
  }

  yield* waitFor(1)

  yield* loopUntil('intro', () => {
    simulate(obj, colliding, mass)
    dbg.text(counter.toString())
  })

  const name = new Spletters({
    fontFamily,
    fontSize: 128,
  })

  const stops = [
    {
      color: RED,
      offset: 0,
    },
    {
      color: BLUE,
      offset: 1 / 3,
    },
    {
      color: GREEN,
      offset: 2 / 3,
    },
    {
      color: YELLOW,
      offset: 1,
    },
  ]

  view.add(name)

  name.edit('Particles', {
    fontFamily,
    fontSize: 128,
  })

  name.children().forEach((txt: Txt) => {
    const custom = new Gradient({
      stops,
      from: [name.left().x - txt.width() / 2 - txt.x(), 0],
      to: [name.right().x + txt.width() / 2 - txt.x(), 0],
    })

    txt.fill(custom)
  })

  yield* name.show(1)

  for (let i = 0; i < obj.length; i++) {
    obj[i].velocity(obj[i].velocity().flipped)
  }

  yield* all(
    name.hide(1),
    loopFor(3, () => {
      simulate(obj, colliding, mass)
      dbg.text(counter.toString())
    })
  )
})

function simulate(
  obj: Particle[],
  colliding: (a: Node | Particle, b: Node | Particle) => boolean,
  mass: (particle: Circle) => number
) {
  const move = (i: number) =>
    obj[i].position(obj[i].position().add(obj[i].velocity()))
  for (let i = 0; i < obj.length; i++) move(i)
  for (let i = 0; i < obj.length; i++) {
    // start from i to avoid double counting
    for (let j = i; j < obj.length; j++) {
      if (i === j) continue
      if (colliding(obj[i], obj[j])) {
        const ds = (from: number, to: number) =>
          obj[to].position().sub(obj[from].position())

        const ds_ij = ds(i, j)
        const unit_ij = ds_ij.scale(1 / ds_ij.magnitude)
        const sum_radius = (obj[j].size().x + obj[i].size().x) / 2

        function correct(i: number, j: number) {
          const ds_var = ds(i, j)
          const unit = ds_var.scale(1 / ds_var.magnitude)
          const correction = unit.scale(sum_radius).sub(ds_var).scale(0.5)
          obj[i].position(obj[i].position().sub(correction))
        }

        correct(i, j)
        correct(j, i)

        const sum_mass = mass(obj[i]) + mass(obj[j])

        const v_diff = (from: number, to: number) =>
          obj[to].velocity().sub(obj[from].velocity())

        const v_ij = v_diff(i, j).dot(unit_ij) // v_ji = v_ij due to dependence on unit

        const dv_i = unit_ij // apply scaling to unit vector
          .scale(v_ij)
          .scale((2 * mass(obj[j])) / sum_mass)

        const dv_j = unit_ij.flipped // unit_ji
          .scale(v_ij) // v_ij = v_ji
          .scale((2 * mass(obj[i])) / sum_mass)

        obj[i].velocity(obj[i].velocity().add(dv_i))
        obj[j].velocity(obj[j].velocity().add(dv_j))

        counter++
      }
    }
  }
}
