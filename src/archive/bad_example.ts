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
  Latex,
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
  arcLerp,
  Color,
  createSignal,
  debug,
  DEFAULT,
  easeInCubic,
  easeInExpo,
  easeInOutCubic,
  easeInOutSine,
  easeOutBounce,
  easeOutCubic,
  easeOutExpo,
  easeOutQuart,
  linear,
  map,
  PlopSpring,
  PossibleVector2,
  spring,
  tween,
  Vector2,
} from '@motion-canvas/core'
import { Pihedron, Three } from '../components/Three'

// CSS fonts
import '../global.css'

// SVG
import { draw } from '../functions/draw'
import { morph } from '../functions/morph'

import { Particle } from '../components/Particle'
import { BG, BG_1, BG_2, BLUE, GREEN, RED, YELLOW } from '../theme/palette'
import { Spletters } from '../components/Spletters'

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
  yield* waitFor(1)

  const blue = new Circle({
    size: 200,
    scale: 0,
    fill: BLUE,
    zIndex: 1,
  })

  view.add(blue)

  yield* blue.scale(1, 1)
  yield* waitFor(1)

  const velvec = new Line({
    points: [
      [0, 0],
      [200, 0]
    ],
    end: 0,
    stroke: 'white',
    lineWidth: 8,
    endArrow: true,
    lineCap: 'round'
  })

  view.add(velvec)

  const txt = new Txt({
    ...preset,
    text: '2',
    opacity: 0,
    offsetY: -1,
    fill: 'white'
  })

  view.add(txt.x(100).y(-100))

  yield* all(
    blue.x(-100, 1),
    velvec.end(1, 1),
    txt.opacity(1, 1),
    txt.offset([0, 0], 1)
  )

  yield* waitFor(1)

  const group = new Node({})
  view.add(group.add(blue).add(velvec).add(txt))

  const red = new Circle({
    size: 200,
    scale: 0,
    fill: RED
  })

  const diag = Math.sqrt(2) * 100

  view.add(red.y(diag).x(0 + diag))

  yield* all(
    group.x(-200, 1),
    red.scale(1, 1)
  )

  yield* waitFor(1)

  yield* all(
    txt.opacity(0, 1),
    txt.offset([0, -1], 1)
  )

  yield* all(
    velvec.end(0, 1),
    velvec.lineWidth(0, 1),
    group.x(100, 1)
  )

  const angle = createSignal(0)
  const deg = new Txt({
    ...preset,
    text: () => angle().toFixed(0),
    opacity: 0
  })

  view.add(deg.x(-200))

  const arc = new Circle({
    size: 100,
    endAngle: angle,
    stroke: 'white',
    lineWidth: 8
  })

  view.add(arc)

  yield* all(
    angle(45, 1),
    deg.opacity(1, 0.5),
  )

  yield* waitFor(1)

  yield* all(
    deg.opacity(0, 1),
    arc.opacity(0, 1)
  )

  yield* waitFor(1)

  const formula = new Pitex({
    tex: math(`v_1 = /frac{ 2 m u_2 + ( m - m ) u_1 }{m + m}`),
    fill: 'white',
    fontSize: 72,
    morpher: morph()
  })

  view.add(formula.y(-300))

  yield* formula.write(1)
  formula.tex(math(`v_1 = /frac{ 2 m u_2 + ( m - m ) u_1 } { m + m }`))
  yield* formula.tex(math(`v_1 = /frac{ 2 m /begin{bmatrix} 0 // 0 /end{bmatrix} + 0 /begin{bmatrix} 2 // 0 /end{bmatrix} } { 2 m }`), 1)
  yield* formula.tex(math(`v_1 = /frac{ /begin{bmatrix} 0 // 0 /end{bmatrix} + /begin{bmatrix} 0 // 0 /end{bmatrix} } { 2 m }`), 1)
  yield* formula.tex(math(`v_1 = /begin{bmatrix} 0 // 0 /end{bmatrix}`), 1)
  yield* formula.tex(math(`v_2 = /frac{ 2 m u_1 + ( m - m ) u_2 } { m + m }`), 1)
  yield* formula.tex(math(`v_2 = /frac{ 2 m /begin{bmatrix} 2 // 0 /end{bmatrix} + 0 /begin{bmatrix} 0 // 0 /end{bmatrix} } { 2 m }`), 1)
  yield* formula.tex(math(`v_2 = /begin{bmatrix} 2 // 0 /end{bmatrix}`), 1)

  const orig = red.position()
  yield* red.x(600, 1, linear)
  yield* waitFor(1)
  yield* red.position(orig, 1)
  yield* waitFor(1.5)
  yield* tween(1, v => {
    red.position(Vector2.arcLerp(orig, new Vector2([200, 0]), easeInOutCubic(v)))
  })
  yield* waitFor(1)
  yield* tween(1, v => {
    red.position(Vector2.arcLerp(new Vector2([200, 0]), orig, easeInOutCubic(v), true))
  })
  yield* waitFor(0.5)
  yield* red.position([400, 400], 1, linear)
  yield* waitFor(3.5)
  yield* formula.tex(math(`v_1 = /frac{ 2 m_2 u_2 + ( m_1 - m_2 ) u_1 } { m_1 + m_2 }`), 1)
  yield* waitFor(1)
  yield* red.position(orig, 1)
  deg.offset([-1, 0])
  velvec.rotation(45).position([0, 0])
  view.add(velvec)
  yield* all(
    deg.offset([0, 0], 1),
    deg.opacity(1, 1),
    velvec.end(1, 1),
    velvec.lineWidth(8, 1)
  )
  
  yield* waitFor(2)
  yield* deg.opacity(0, 1)
  yield* formula.tex(math(`v_{1n} = /frac{ 2 m_2 u_{2n} + ( m_1 - m_2 ) u_{1n} } { m_1 + m_2 }`), 1)

  const u_1 = new Pitex({
    tex: `u_{1n}`,
    fontSize: 64,
    fill: 'white',
    morpher: morph()
  })

  view.add(u_1.x(170))

  yield* all(
    u_1.write(1),
    velvec.end(Math.SQRT1_2, 1)
  )

  yield* waitFor(3)

  const tanvec = new Line({
    points: [
      [0, 0],
      [200, 0]
    ],
    end: 0,
    stroke: 'white',
    lineWidth: 8,
    endArrow: true,
    lineCap: 'round'
  })

  view.add(tanvec.rotation(-45))

  yield* all(
    tanvec.end(Math.SQRT1_2, 1),
    u_1.tex(`u_{1t}`, 1),
    u_1.position([170, -100], 1)
  )

  yield* waitFor(1)
  yield* formula.tex(`v_{1t} = u_{1t}`, 1)
  yield* waitFor(4)

  yield* formula.tex(`v_1 = v_{1n} + v_{1t}`, 1)

  yield* waitFor(2)

  const circ = new Circle({
    size: 0,
    fill: BG,
  })

  view.add(circ)

  yield* circ.size(1000, 1)
})
