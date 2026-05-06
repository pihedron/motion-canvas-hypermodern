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
  Video,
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
  easeInOutSine,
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

import sim from '../sim.mp4'
import ferris from '../ferris_gesture.svg?raw'
import image from '../image.png'

// a better code highlighter
const highlighter = new ShikiHighlighter({
  highlighter: {
    lang: 'rust', // more languages supported than lezer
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

function code() {
  return new Code({ fontFamily: 'JetBrains Mono', highlighter })
}

const preset = {
  fill: 'white',
  fontFamily: 'Google Sans',
  fontSize: 96,
}

export default makeScene2D(function* (view) {
  const dbg = new Txt({
    fill: 'white',
    fontSize: 64,
    y: -400,
  })

  dbg.opacity(0)

  view.add(dbg)

  const bg = new Rect({ fill: 'black', width: 1920, height: 1080 })
  view.add(bg)

  const mask = new Circle({ fill: 'white' })
  view.add(mask)

  const vid = new Video({ src: sim, compositeOperation: 'source-in' })
  vid.width(1920).height(1080)
  view.add(new Node({ cache: true }).add(mask).add(vid))

  yield vid.play()

  yield* mask.size(2300, 2)

  yield* waitUntil('that I')
  bg.parent().remove()
  bg.remove()
  yield* mask.opacity(0, 1)
  mask.remove()
  vid.remove()

  const lin = new Spletters({})
  lin.edit('Linear Algebra', preset)
  view.add(lin)
  yield* lin.show(1)
  yield* lin.y(-96, 1)

  const cla = new Spletters({})
  cla.y(96).edit('Classical Mechanics', preset)
  view.add(cla)
  yield* cla.show(1)

  yield* waitUntil('we will')
  yield* all(lin.hide(1), cla.hide(1))

  const formula = new Pitex({
    fontSize: 96,
    fill: 'white',
    tex: math(
      '/Delta{v_a} = /frac{2m_b}{m_a+m_b} ((u_b-u_a)/cdot/hat{s}) /hat{s}',
    ),
  })
  view.add(formula)

  yield* formula.write(2)
  yield* all(
    formula.x(-800, 1),
    formula.scale(2, 1),
    formula.childAs(0).childAs(0).opacity(0, 1),
    formula.childAs(0).childAs(1).opacity(0, 1),
    formula.childAs(0).childAs(2).opacity(0, 1),
    formula.childAs(0).childAs(4).opacity(0, 1),
    formula.childAs(0).childAs(3).childAs<Path>(2).fill(BLUE, 1),
    formula.childAs(0).childAs(3).childAs<Path>(3).fill(BLUE, 1),
    formula.childAs(0).childAs(3).childAs<Path>(5).fill(RED, 1),
    formula.childAs(0).childAs(3).childAs<Path>(6).fill(RED, 1),
    formula.childAs(0).childAs(3).childAs<Path>(8).fill(GREEN, 1),
    formula.childAs(0).childAs(3).childAs<Path>(9).fill(YELLOW, 1),
    formula.childAs(0).childAs(3).childAs<Path>(10).fill(YELLOW, 1),
  )

  yield* waitFor(0.5)

  yield* formula.childAs(0).childAs(3).y(100, 1)

  formula.remove()

  const clip = new Circle({ clip: true })

  const verlet = code()
  verlet.code(`\
  pos += vel * t + acc * 0.5 * t * t;
  vel += acc * t;`)
  view.add(clip.add(verlet))

  yield* clip.size(1100, 1)

  yield* waitUntil('math video')
  clip.parent().remove()
  clip.remove()
  view.add(verlet)

  yield* verlet.code(
    `\
  pub fn step(&mut self, t: f32) {
      self.pos += self.vel * t + self.acc.scale_by(0.5) * t * t;
      self.vel += self.acc * t;
  }`,
    1,
  )
  yield* verlet.selection(
    [
      [0, 11],
      [0, 30],
    ],
    1,
  )

  lin
    .x(-400)
    .y(-200)
    .edit('mutable reference', { ...preset, fontSize: 64 })
  yield* lin.show(1)
  yield* all(
    ...lin.select('mutable').map((char) => char.fill('#9d7cd8', 1)),
    ...lin.select('reference').map((char) => char.fill('#89ddff', 1)),
  )
  yield* waitFor(0.5)
  yield* all(verlet.filters.blur(8, 1), lin.filters.blur(4, 1))

  const crab = new SVG({ svg: ferris })
  view.add(crab)

  const parent = crab.childAs(0)
  parent.children().forEach((path: Path) => path.lineWidth(8).stroke('#f74c00'))
  parent.childAs<Path>(0).stroke('#a52b00')
  parent.childAs<Path>(1).stroke('#a52b00')
  parent.childAs<Path>(3).stroke('#a52b00')
  parent.childAs<Path>(5).stroke('black')
  parent.childAs<Path>(6).stroke('white')
  parent.childAs<Path>(7).stroke('black')
  parent.childAs<Path>(8).stroke('white')
  crab.scale(2)

  yield* draw(crab, 0.2)
  yield* all(
    ...parent.children().map((path: Path) => path.fill(path.stroke(), 1)),
    ...parent.children().map((path: Path) => path.lineWidth(0, 1)),
  )

  yield* all(
    verlet.scale(0, 1),
    lin.scale(0, 1),
    lin.position(crab.position(), 1),
    crab.scale(0, 1),
  )

  verlet.remove()
  lin.remove()
  crab.remove()

  yield* waitFor(1)

  const img = new Img({ src: image })
  view.add(img)
  img.scale([0, 2])

  yield* img.scale(2, 1, easeInOutSine)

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

  yield* all(
    img.opacity(0.5, 1),
    img.scale(1, 1),
    loopFor(1, () => simulate(obj, colliding, mass)),
  )
  yield* loopFor(1, () => {
    simulate(obj, colliding, mass)
  })
  const poly = new Polygon({
    sides: 6,
    size: 600,
    fill: GREEN,
    scale: 0,
  })
  view.add(poly)
  yield* all(
    loopFor(1, () => {
      simulate(obj, colliding, mass)
    }),
    poly.scale(1, 1),
    poly.rotation(180, 1),
  )

  img.remove()

  yield* all(...view.children().map((child) => child.opacity(0, 1)))
})

function simulate(
  obj: Particle[],
  colliding: (a: Node | Particle, b: Node | Particle) => boolean,
  mass: (particle: Circle) => number,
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
      }
    }
  }
}
