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

import villain from '../vector.svg?raw'
import { ShaderBackground } from '../components/ShaderBackground'
import { GridBackground } from '../components/GridBackground'

import particlessvg from '../particles.svg?raw'
import surroundingssvg from '../surroundings.svg?raw'
import { write } from 'fs'
import path from 'path'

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
  
  const veleq = new Pitex({
    tex: math(`u_1 + v_1 = v_2 + u_2`),
    fontSize: 96,
    fill: 'white',
  })

  view.add(veleq)

  yield* veleq.write(1)
  yield* waitUntil('m_2')
  yield* veleq.tex(math(`m_2 ( u_1 + v_1 ) = m_2 ( v_2 + u_2 )`), 1)
  yield* veleq.tex(math(`m_2 u_1 + m_2 v_1 = m_2 v_2 + m_2 u_2`), 1)
  yield* waitFor(1)
  yield* veleq.tex(math(`\
/begin{align}
m_2 u_1 + m_2 v_1 &= m_2 v_2 + m_2 u_2 //
m_1 v_1 + m_2 v_2 &= m_1 u_1 + m_2 u_2
/end{align}
`), 1)

  yield* waitFor(1)
  yield* veleq.fontSize(54, 1)

  yield* veleq.tex(math(`\\
/begin{align}
m_2 u_1 + m_2 v_1 + m_1 v_1 + m_2 v_2 &= m_2 v_2 + m_2 u_2 + m_1 u_1 + m_2 u_2
/end{align}
`), 2)

  yield* waitUntil('momentom 2nd')

  const pointer1 = new Line({
    points: [
      [-200, 200],
      [0, 0],
    ],
    stroke: 'white',
    lineWidth: 8,
    endArrow: true,
    opacity: 0,
    end: 0,
    lineCap: 'round'
  })

  view.add(pointer1.x(-160).y(70))

  yield* all(
    pointer1.opacity(1, 1),
    pointer1.end(1, 1)
  )

  const pointer2 = new Line({
    points: [
      [200, -200],
      [0, 0],
    ],
    stroke: 'white',
    lineWidth: 8,
    endArrow: true,
    opacity: 0,
    end: 0,
    lineCap: 'round'
  })

  view.add(pointer2.x(180).y(-70))

  yield* all(
    pointer2.opacity(1, 1),
    pointer2.end(1, 1)
  )

  yield* waitFor(2)

  yield* all(
    pointer1.opacity(0, 1),
    pointer2.opacity(0, 1),
    pointer1.end(0, 1),
    pointer2.end(0, 1)
  )

  yield* waitFor(1.5)

  yield* veleq.tex(math(`\\
/begin{align}
m_2 u_1 + m_2 v_1 + m_1 v_1 &= 2 m_2 u_2 + m_1 u_1
/end{align}
`), 1)

  const img = new Img({ src: 'diamond_sword.png', smoothing: false, size: 200, scale: 0 })
  view.add(img.y(300).zIndex(1))

  yield* all(
    img.scale(1, 1),
    img.rotation(-45, 1),
    img.x(-100, 1)
  )

  const unknown = new Pitex({
    tex: math(`v_2`),
    fontSize: 96,
    fill: 'white',
  })

  view.add(unknown.x(100).y(300))

  yield* unknown.write(0.5)

  yield* all(
    img.x(-110, 0.5),
    img.rotation(-60, 0.5)
  )

  yield* all(
    img.x(100, 0.5),
    img.rotation(0, 0.5),
    img.y(320, 0.5),
    delay(0.25, unknown.opacity(0, 0.75, easeOutExpo))
  )

  yield* waitFor(0.5)

  yield* img.opacity(0, 1)

  yield* waitFor(3)

  const vdata = 'M173 380Q173 405 154 405Q130 405 104 376T61 287Q60 286 59 284T58 281T56 279T53 278T49 278T41 278H27Q21 284 21 287Q21 294 29 316T53 368T97 419T160 441Q202 441 225 417T249 361Q249 344 246 335Q246 329 231 291T200 202T182 113Q182 86 187 69Q200 26 250 26Q287 26 319 60T369 139T398 222T409 277Q409 300 401 317T383 343T365 361T357 383Q357 405 376 424T417 443Q436 443 451 425T467 367Q467 340 455 284T418 159T347 40T241 -11Q177 -11 139 22Q102 54 102 117Q102 148 110 181T151 298Q173 362 173 380Z'

  const vnodes = veleq.childAs(0).children().flatMap((path: Path) => path instanceof Path && path.data() == vdata ? [path] : path.children().filter((child: Node) => child instanceof Path && child.data() == vdata))
  
  yield* all(veleq.fontSize(72, 1), ...vnodes.flatMap((node) => node.parent().children().map((path: Path) => path.fill(RED, 1))))

  yield* veleq.tex(math(`m_2 u_1 + v_1 ( m_2 + m_1 ) = 2 m_2 u_2 + m_1 u_1`), 1)
  yield* waitUntil('logical')
  yield* veleq.tex(math(`v_1 ( m_2 + m_1 ) = 2 m_2 u_2 + m_1 u_1 - m_2 u_1`), 1)
  yield* waitFor(2)
  yield* veleq.tex(math(`v_1 = /frac{ 2 m_2 u_2 + m_1 u_1 - m_2 u_1 } { m_1 + m_2 }`), 1)
  yield* waitFor(2)
  yield* veleq.tex(math(`v_1 = /frac{ 2 m_2 u_2 + ( m_1 - m_2 ) u_1 } { m_1 + m_2 }`), 1)
  yield* waitFor(2)

  pointer1.points([
    [200, -200],
    [0, 0]
  ]).x(500).y(-130)

  yield* all(
    pointer1.opacity(1, 1),
    pointer1.end(1, 1)
  )

  yield* waitFor(1.5)

  yield* all(
    pointer1.points([
      [100, -200],
      [0, 0]
    ], 1),
    pointer1.position([230, -110], 1)
  )

  yield* waitFor(1)

  yield* all(
    pointer1.end(0, 1),
    pointer1.opacity(0, 1)
  )

  yield* waitFor(2)

  yield* veleq.tex(math(`v_2 = /frac{ 2 m_1 u_1 + ( m_2 - m_1 ) u_2 } { m_1 + m_2 }`), 1)
  yield* waitFor(1)
  yield* veleq.tex(math(`v_1 = /frac{ 2 m_2 u_2 + ( m_1 - m_2 ) u_1 } { m_1 + m_2 }`), 1)

  yield* waitUntil('problem')

  yield* all(
    veleq.fontSize(56, 1),
    veleq.fill(RED, 1)
  )
  yield* waitFor(1)
})
