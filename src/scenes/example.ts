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
  easeOutSine,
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

import voxelShader from '../shaders/voxel.glsl'
import { ElementTexture } from '../components/ElementTexture'
import spletters from '../archive/spletters'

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

  const spl = new Spletters({})
  spl.edit('Dot Product', preset)
  view.add(spl)

  yield* spl.show(1)

  yield* all(
    ...spl.children().map((child, i) => delay(i / 10, child.y(-300, 1))),
  )

  const u = new Line({
    points: [
      [-100, 0],
      [100, 0],
    ],
    stroke: BLUE,
    lineWidth: 8,
    lineCap: 'round',
    endArrow: true,
  })

  u.x(-200).rotation(-45).scale(0)

  const v = u.clone()
  v.stroke(RED).x(200)

  view.add(u).add(v)

  yield* all(u.scale(1, 1), v.scale(1, 1))

  const tex = new Pitex({
    tex: math(`/vec{u} /cdot /vec{v} = k`),
    fontSize: 96,
    fill: 'white',
  })

  view.add(tex.y(300))

  yield* tex.write(1)

  yield* waitFor(2)

  yield* all(
    u.scale(0, 1),
    u.rotation(-90, 1),
    v.scale(0, 1),
    v.rotation(-90, 1),
  )

  yield* tex.y(0, 1)

  yield* tex.tex(
    math(
      `/vec{u} /cdot /vec{v} = /vec{u} _x /vec{v} _x + /vec{u} _y /vec{v} _y`,
    ),
    1,
  )

  yield* waitFor(4)

  yield* tex.tex(
    math(`/vec{u} /cdot /vec{v} = | /vec{u} | | /vec{v} | /cos{/theta}`),
    1,
  )

  yield* waitUntil('analogous')

  yield* tex.y(300, 1)

  v.scale(1)
    .rotation(0)
    .points([
      [0, 0],
      [400, 0],
    ])
    .end(0)
    .lineWidth(0)
    .x(-200)
    .y(100)

  u.scale(1)
    .rotation(-45)
    .points([
      [0, 0],
      [300, 0],
    ])
    .end(0)
    .lineWidth(0)
    .x(-200)
    .y(100)

  yield* all(v.end(1, 1), v.lineWidth(8, 1))
  yield* all(u.end(1, 1), u.lineWidth(8, 1))

  const shadow = u
    .clone()
    .stroke(GREEN)
    .x(-200)
    .y(100)
    .rotation(-45)
    .endArrow(false)
    .opacity(0)

  view.add(shadow)

  yield* shadow.opacity(1, 1)
  yield* all(shadow.rotation(0, 1), shadow.end(Math.SQRT1_2, 1))
  yield* waitFor(1)
  yield* all(
    shadow.points(
      [
        [0, 0],
        [300 * 4, 0],
      ],
      1,
    ),
    u.opacity(0.5, 1),
    v.opacity(0.5, 1),
  )
  yield* waitFor(3)
  yield* all(shadow.opacity(0, 1), u.opacity(1, 1), v.opacity(1, 1))
  yield* waitFor(1)
  yield* all(
    v.points(
      [
        [0, 0],
        [100, 0],
      ],
      1,
    ),
    tex.tex(
      math(`/vec{u} /cdot /hat{n} = | /vec{u} | | /hat{n} | /cos{/theta}`),
      1,
    ),
  )

  yield* waitFor(1)
  shadow.points(u.points()).rotation(-45).end(1)
  yield* shadow.opacity(1, 1)
  yield* all(
    shadow.rotation(0, 1),
    shadow.end(Math.SQRT1_2, 1),
    tex.tex(math(`/vec{u} /cdot /hat{n} = | /vec{u} | /cos{/theta}`), 1),
  )

  yield* waitFor(3)

  yield* tex.tex(
    math(
      `/vec{u} /cdot /hat{n} = /vec{u} _x /hat{n} _x + /vec{u} _y /hat{n} _y`,
    ),
    1,
  )

  yield* waitUntil('multiply')
  shadow.endArrow(true).arrowSize(0)
  yield* all(
    tex.tex(math(`( /vec{u} /cdot /hat{n} ) /hat{n} = /vec{u} _n`), 1),
    shadow.arrowSize(24, 1),
  )
  yield* all(
    ...(
      tex
        .childAs(0)
        ?.children()
        .flatMap((child: Node) =>
          child.children().length ? child.children() : child,
        ) as Path[]
    )
      .filter((child) => child.absolutePosition().x - view.width() / 2 > 180)
      .map((child: Path) => child.fill(GREEN, 1)),
  )

  yield* waitUntil('revisiting')

  yield* all(
    tex.unwrite(1),
    u.opacity(0, 1),
    v.opacity(0, 1),
    shadow.opacity(0, 1),
    spl.hide(1)
  )

  tex.tex(math(`v_1 - u_1 =`)).y(0)

  yield* tex.write(1)
  yield* waitFor(0.5)
  yield* tex.tex(math(`v_1 - u_1 = /hat{n}`), 1)
  yield* waitFor(0.5)
  yield* tex.tex(math(`v_1 - u_1 = ( /cdot ) /hat{n}`), 1)
  yield* tex.tex(math(`v_1 - u_1 = ( ( u_2 - u_1 ) /cdot ) /hat{n}`), 1)
  yield* tex.tex(math(`v_1 - u_1 = ( ( u_2 - u_1 ) /cdot /hat{n} ) /hat{n}`), 1)

  yield* waitFor(2)

  yield* tex.unwrite(1)
})
