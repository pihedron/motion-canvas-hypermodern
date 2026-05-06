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
  const vec = new Spletters({})
  vec.edit('Vectors', preset)
  view.add(vec)

  yield* waitFor(1)
  yield* vec.show(1)
  yield* waitUntil('about')

  const arrow = new Line({
    points: [
      [0, 0],
      [200, 0],
    ],
    stroke: 'white',
    endArrow: true,
    lineWidth: 0,
    lineCap: 'round',
    end: 0,
  })
  view.add(arrow)

  yield* all(vec.y(-270, 1), arrow.end(1, 1), arrow.lineWidth(8, 1))

  yield* waitUntil('direction')

  yield* arrow.rotation(-135, 1)
  const vil = new SVG({ svg: villain, position: [300, 350] })
  view.add(vil)
  yield* all(arrow.scale(2, 1), arrow.position([100, 200], 1), draw(vil, 0.03))

  yield* vil.position([300, 900], 1)

  yield* waitUntil('using')
  yield* arrow.x(-300, 1)

  const tex = new Pitex({
    tex: math(`\
/begin{bmatrix}
a_1 //
/vdots //
a_n //
/end{bmatrix}`),
    fontSize: 96,
    fill: 'white',
    position: [0, 100],
  })
  view.add(tex)

  const code = new Code({
    fontFamily: 'JetBrains Mono',
    highlighter,
    position: [500, 100],
  })
  view.add(code)

  yield* all(
    tex.write(1),
    code.code('// in programming\n[a[0], ..., a[n-1]]', 1),
  )

  yield* waitFor(1)

  const cpp = new ShikiHighlighter({
    highlighter: {
      lang: 'cpp',
      theme: 'tokyo-night',
    },
  })

  const code2 = new Code({
    fontFamily: 'JetBrains Mono',
    highlighter: cpp,
    scale: 0,
  })

  const circle = new Circle({
    size: 0,
    fill: BG_1,
    clip: true,
  })
  view.add(circle.add(code2))

  yield* circle.size(1600, 1)

  vec.remove()
  tex.remove()
  code.remove()
  arrow.remove()

  code2.code(`\
#include <vector>

int main()
{ // my IOI friends hate my brackets
  std::vector<int> dynamic_array;
  dynamic_array.push_back(67 + 2);
  return 0;
}`)

  yield* code2.scale(1, 1, easeOutBounce)

  yield* code2.selection(code2.findAllRanges('vector'), 0.5)
  yield* waitFor(1)
  yield* code2.selection(DEFAULT, 0.5)
  circle.zIndex(1)
  const bg = new GridBackground({
    stagger: 1,
    lineStagger: 0.05,
    density: 0.5,
    opac: 0.2,
    thickness: 4,
  })
  view.add(bg)
  yield* all(circle.size(0, 1), bg.time(1, 2))

  view.add(arrow)
  arrow
    .rotation(0)
    .scale(1)
    .position([0, 0])
    .points([
      [-360, 240],
      [340, -60],
    ])
    .end(0)
    .lineWidth(0)
    .arrowSize(0)

  yield* all(arrow.end(1, 1), arrow.lineWidth(8, 1), arrow.arrowSize(24, 1))

  arrow.zIndex(2)

  const xcom = new Line({
    points: [
      [-360, 240],
      [340, 240],
    ],
    stroke: BLUE,
    lineWidth: 8,
    lineCap: 'round',
    end: 0,
  })

  const ycom = new Line({
    points: [
      [340, 240],
      [340, -60],
    ],
    stroke: RED,
    lineWidth: 8,
    lineCap: 'round',
    end: 0,
  })

  const colVec = new Pitex({
    tex: math(`\
/begin{bmatrix}
x //
y //
/end{bmatrix}`),
    fontSize: 96,
    fill: 'white',
    position: [0, -240],
  })

  view.add(colVec)
  view.add(xcom.zIndex(1))
  view.add(ycom.lineWidth(0))

  const y = colVec.childAs(0).childAs<Path>(1).fill(RED)
  const x = colVec.childAs(0).childAs<Path>(2).fill(BLUE)

  yield* all(
    chain(xcom.end(1, 0.5), ycom.lineWidth(8, 0), ycom.end(1, 0.5)),
    colVec.write(2),
  )

  yield* waitUntil('components')

  yield* all(
    x.absolutePosition(
      xcom
        .absolutePosition()
        .add(
          new Vector2(xcom.points()[0] as PossibleVector2)
            .add(new Vector2(xcom.points()[1] as PossibleVector2))
            .div(2),
        ),
      1,
    ),
    x.offset([1, 3], 1),
  )

  yield* waitFor(2)

  yield* all(
    y.absolutePosition(
      ycom
        .absolutePosition()
        .add(
          new Vector2(ycom.points()[0] as PossibleVector2)
            .add(new Vector2(ycom.points()[1] as PossibleVector2))
            .div(2),
        ),
      1,
    ),
    y.offset([-1, 1], 1),
  )

  yield* colVec.unwrite(1)

  const arr = new Line({
    points: [
      [340, -60],
      [40, -260],
    ],
    stroke: 'white',
    lineWidth: 0,
    lineCap: 'round',
    end: 0,
    arrowSize: 24,
    endArrow: true,
  })
  view.add(arr.zIndex(2))
  colVec.remove()

  yield* all(arr.end(1, 1), arr.lineWidth(8, 1))

  const xxcom = new Line({
    points: [
      [40, -260],
      [340, -260],
    ],
    stroke: GREEN,
    lineWidth: 8,
    lineCap: 'round',
    end: 0,
  })

  const yycom = new Line({
    points: [
      [340, -260],
      [340, -60],
    ],
    stroke: YELLOW,
    lineWidth: 0,
    lineCap: 'round',
    end: 0,
  })

  view.add(xxcom.zIndex(1))
  view.add(yycom)

  yield* all(chain(xxcom.end(1, 0.5), yycom.lineWidth(8, 0), yycom.end(1, 0.5)))

  const vecSum = new Pitex({
    tex: math(`\
/begin{bmatrix}
7 - 3 //
3 + 2 //
/end{bmatrix}`),
    fontSize: 96,
    fill: 'white',
    position: [-400, -240],
  })
  view.add(vecSum)

  const x1 = vecSum.childAs(0).childAs<Path>(6).fill(BLUE)
  const x2 = vecSum.childAs(0).childAs<Path>(2).fill(GREEN)
  vecSum.childAs(0).childAs<Path>(1).fill(GREEN)
  const y1 = vecSum.childAs(0).childAs<Path>(3).fill(RED)
  const y2 = vecSum.childAs(0).childAs<Path>(5).fill(YELLOW)
  vecSum.childAs(0).childAs<Path>(4).fill(YELLOW)

  yield* vecSum.write(3)

  yield* waitFor(3)

  const summed = new Line({
    points: [arrow.points()[0], arr.points()[1]],
    stroke: 'white',
    lineWidth: 0,
    lineCap: 'round',
    end: 0,
    arrowSize: 24,
    endArrow: true,
  })
  view.add(summed.zIndex(3))

  yield* all(
    summed.lineWidth(8, 1),
    summed.end(1, 1),
    arrow.stroke(BG_2, 1),
    arr.stroke(BG_2, 1),
    xcom.stroke(BG_1, 1),
    ycom.stroke(BG_1, 1),
    xxcom.stroke(BG_1, 1),
    yycom.stroke(BG_1, 1),
  )

  yield* waitFor(0.5)

  yield* all(arrow.position([50, 50], 1), arrow.stroke('white', 1))

  yield* all(arrow.position([0, 0], 1), arrow.stroke(BG_2, 1))

  yield* all(arr.position([50, -50], 1), arr.stroke('white', 1))

  yield* all(arr.position([0, 0], 1), arr.stroke(BG_2, 1))

  yield* all(
    vecSum.unwrite(1),
    summed.end(0, 1),
    summed.lineWidth(0, 1),
    arrow.end(0, 1),
    arr.end(0, 1),
    xcom.end(0, 1),
    ycom.end(0, 1),
    xxcom.end(0, 1),
    yycom.end(0, 1),
  )

  summed.remove()
  arrow.remove()
  arr.remove()
  xcom.remove()
  ycom.remove()
  xxcom.remove()
  yycom.remove()
  vecSum.remove()

  yield* bg.time(0, 1)

  arrow
    .stroke('white')
    .lineWidth(0)
    .x(200)
    .y(200)
    .rotation(-45)
    .points([
      [0, 0],
      [200, 0],
    ])

  view.add(arrow)

  yield* all(arrow.end(1, 1), arrow.lineWidth(8, 1))

  const scalarSignal = createSignal(1)

  const scaled = new Line({
    points: () => [
      arrow.points()[0],
      new Vector2(arrow.points()[1] as PossibleVector2).mul(scalarSignal()),
    ],
    stroke: GREEN,
    lineWidth: 8,
    lineCap: 'round',
    end: 1,
    arrowSize: 24,
    endArrow: true,
  })
  view.add(scaled.position(arrow.position()).rotation(arrow.rotation()))

  const texSignal = createSignal(() =>
    math(`\
${scalarSignal().toFixed(1)}/vec{a} =

/begin{bmatrix}
${scalarSignal().toFixed(1)} /vec{a}_x //
${scalarSignal().toFixed(1)} /vec{a}_y
/end{bmatrix}
`),
  )

  const scaledVec = new Pitex({
    tex: texSignal,
    fontSize: 96,
    fill: 'white',
    position: [-450, 0],
  })
  view.add(scaledVec)

  yield* scaledVec.write(1)

  yield* waitFor(3)

  yield* scalarSignal(3, 1)
  yield* scalarSignal(2, 1)

  const copy = arrow.clone()
  view.add(copy)

  yield* waitFor(3)

  yield* all(
    tween(1, (t) => {
      copy.position(
        Vector2.arcLerp(
          arrow.position(),
          arrow.position().add(arrow.parsedPoints()[1].rotate(-45)),
          easeInOutCubic(t),
        ),
      )
    }),
  )

  const anotherCopy = copy.clone()
  view.add(anotherCopy)

  yield* scalarSignal(3, 1)

  yield* tween(1, (t) => {
    anotherCopy.position(
      Vector2.arcLerp(
        copy.position(),
        copy.position().add(copy.parsedPoints()[1].rotate(-45)),
        easeInOutCubic(t),
      ),
    )
  })

  yield* waitFor(1)

  yield* all(
    copy.end(0, 1),
    anotherCopy.end(0, 1),
    copy.lineWidth(0, 1),
    anotherCopy.lineWidth(0, 1),
  )

  yield* scalarSignal(1, 1)
  yield* scalarSignal(2, 1)
  yield* all(arrow.rotation(0, 1), scaled.rotation(0, 1))
  yield* all(arrow.rotation(-90, 1), scaled.rotation(-90, 1))
  yield* all(arrow.rotation(-45, 1), scaled.rotation(-45, 1))

  yield* waitFor(2)

  yield* scalarSignal(-1, 1)

  yield* waitFor(1)

  arrow.zIndex(0)
  code2.remove().dispose()
  circle.fill(BG)

  yield* circle.size(2200, 1)

  arrow.remove().dispose()
  scaled.remove().dispose()
  scaledVec.remove().dispose()
  copy.remove().dispose()
  anotherCopy.remove().dispose()

  yield* waitFor(1)

  const ss = new Pitex({
    tex: math(`/vec{v} = x /hat{/imath} + y /hat{/jmath}`),
    fontSize: 96,
    fill: 'white',
    // morpher: morph()
  })
  view.add(ss)

  circle.remove()

  // ss.childAs(0).childAs<Path>(2).fill(BLUE)
  // ss.childAs(0).childAs<Path>(5).fill(RED)

  yield* ss.write(1)
  yield* waitFor(4)
  yield* ss.tex(
    math(`\
/vec{v} = x 
/begin{bmatrix}
1 //
0
/end{bmatrix} 
+ y 
/begin{bmatrix}
0 //
1
/end{bmatrix}`),
    1,
  )

  yield* waitFor(2)

  yield* ss.unwrite(1)

  ss.remove()

  yield* waitFor(1)

  const morphTex = new Pitex({
    tex: math(`/vec{v} = 
/begin{bmatrix} 
/vec{v}_x //
/vec{v}_y
/end{bmatrix}`),
    fontSize: 96,
    fill: 'white',
    morpher: morph(),
  })
  view.add(morphTex)

  yield* morphTex.write(1)

  yield* waitFor(2)

  yield* morphTex.tex(
    math(`/vec{v} = /vec{v}_n /hat{n} + /vec{v}_t /hat{t}`),
    1,
  )

  yield* waitUntil('momentum')

  const momentum = new Spletters({})
  momentum.edit('Momentum', preset)
  view.add(momentum)

  yield* all(
    morphTex.position([-480, -270], 1),
    morphTex.filters.blur(4, 1),
    morphTex.scale(0.5, 1),
    delay(0.5, momentum.show(0.5)),
  )

  yield* waitFor(1)

  const part = new SVG({ svg: particlessvg })
  view.add(part.opacity(0))

  const ny = -700

  yield* all(
    delay(0.5, chain(part.opacity(1, 0), draw(part, 0.1))),
    momentum.y(ny, 1),
    morphTex.y(morphTex.y() + ny * morphTex.scale().y, 1),
  )

  morphTex.remove()
  momentum.remove()

  yield* part.opacity(0, 1)

  yield* waitFor(1)

  ss.tex(math(`/vec{p} = m /vec{v}`))
  ss.position([0, 0]).scale(1).fill('white').zIndex(1)
  view.add(ss)

  yield* ss.write(2)

  yield* waitFor(2)

  const m = ss.childAs(0).childAs<Path>(2)

  yield* m.fill(RED, 0.5)

  const plus = new Pitex({
    tex: '+',
    fontSize: 64,
    fill: 'white',
  })
  view.add(plus)

  plus.position([80, -20]).opacity(0)

  yield* all(plus.opacity(1, 1), plus.y(-60, 1))

  yield* all(plus.opacity(0, 1), plus.y(-20, 1))

  const vecv = ss.childAs(0).childAs(3).childAs<Path>(1)
  const vecp = ss.childAs(0).childAs(0).childAs<Path>(1)

  yield* vecv.fill(BLUE, 1)

  yield* waitFor(3)

  const vecpx = vecp.x()

  yield* vecp.x(vecpx + 4, 1)
  yield* vecp.x(vecpx, 1)

  yield* waitFor(1)

  yield* ss.unwrite(1)

  const cons = new Pitex({
    tex: math(`m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2`),
    fontSize: 96,
    fill: 'white',
  })
  view.add(cons)

  const prnt = cons.childAs(0)

  const quantify = (node: Path | Node) =>
    node instanceof Path
      ? node.left().x
      : Math.min(...node.childrenAs<Path>().map((path: Path) => path.left().x))

  // prnt.children(prnt.children().sort((a: Path | Node, b: Path | Node) => quantify(a) - quantify(b)))

  yield* cons.write(2)

  yield* waitFor(2)

  const underline = new Line({
    stroke: 'white',
    lineWidth: 0,
    end: 0,
    lineCap: 'round',
  })
  view.add(underline)

  underline.points([
    [-780, 80],
    [-60, 80],
  ])

  yield* all(underline.end(1, 0.5), underline.lineWidth(8, 0.5))

  yield* waitFor(1)

  yield* all(underline.start(1, 0.5), underline.lineWidth(0, 0.5))

  yield* waitFor(1)

  underline
    .start(0)
    .end(0)
    .points([
      [80, 80],
      [770, 80],
    ])

  yield* all(underline.end(1, 0.5), underline.lineWidth(8, 0.5))

  yield* waitFor(1)

  yield* all(underline.start(1, 0.5), underline.lineWidth(0, 0.5))

  yield* waitUntil('conditions')

  yield* cons.unwrite(1)

  const txts = [
    new Txt({ ...preset, text: 'friction' }),
    new Txt({ ...preset, text: 'restitution' }),
    new Txt({ ...preset, text: 'deformation' }),
  ]

  txts[2].x(-300).y(-100)
  txts[1].x(400)
  txts[0].y(300)

  txts.forEach((txt) => view.add(txt.scale(0)))

  yield* all(...txts.map((txt) => txt.scale(1, 0.5)))

  yield* waitFor(1)

  const obj = [
    new Particle({
      size: 200,
      fill: RED,
      position: [-1000, 500],
      velocity: new Vector2([30, -15]),
    }),
    new Particle({
      size: 200,
      fill: BLUE,
      position: [1000, -500],
      velocity: new Vector2([-30, 15]),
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
    loopUntil('done', () => {
      simulate(obj, colliding, mass)
    }),
    ...txts.map((txt) => txt.scale(0, 1)),
  )

  yield* waitFor(1)

  view.add(momentum.y(0))

  momentum.edit('Perfectly Elastic', preset)

  yield* momentum.show(1)

  obj[0].velocity(new Vector2([30, -15]))
  obj[1].velocity(new Vector2([-30, 15]))

  yield* waitFor(2)

  cons.tex(math('/Delta{E_k} = 0')).opacity(0)

  yield* all(
    loopUntil('bounce', () => {
      simulate(obj, colliding, mass)
    }),
    momentum.hide(1),
    delay(1, chain(cons.opacity(1, 0), cons.write(1))),
  )

  momentum.remove().dispose()

  yield* waitFor(3)

  yield* cons.edit('/Delta{E_k} /neq 0', 1)

  yield* waitFor(1)

  const mover = new Polygon({ sides: 3, fill: GREEN, size: 200, rotation: 180 })
  view.add(mover.x(-1100).y(-50))

  yield* mover.x(-250, 1, linear)
  yield* all(mover.x(1100, 2, linear), cons.x(1100 + 250, 2, linear))

  const surr = new SVG({ svg: surroundingssvg })
  view.add(surr)

  yield* draw(surr, 0.1)
  yield* waitFor(0.5)
  yield* surr.opacity(0, 0.5)

  surr.remove()

  const rubber = new Circle({
    size: 200,
    fill: 'white',
    y: -700,
  })
  view.add(rubber)

  yield* rubber.y(0, 1, easeOutBounce)
  yield* rubber.width(300, 0.5)
  yield* spring(
    { mass: 1, damping: 10, initialVelocity: -10, stiffness: 1000 },
    300,
    200,
    (value) => rubber.width(value),
  )
  yield* rubber.y(700, 1)

  const mtex = new Pitex({
    tex: math(`v_1 = /ldots`),
    fill: 'white',
    fontSize: 96,
    morpher: morph(),
  })
  view.add(mtex)

  yield* mtex.write(1)
  yield* waitFor(2)
  yield* mtex.tex(math(`m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2`), 1)
  yield* waitFor(1)
  yield* all(
    mtex.tex(
      math(
        `/frac{1}{2} m_1 u_1 ^2 + /frac{1}{2} m_2 u_2 ^2 = /frac{1}{2} m_1 v_1 ^2 + /frac{1}{2} m_2 v_2 ^2`,
      ),
      1,
    ),
    mtex.fontSize(64, 1),
  )
  yield* waitFor(1)
  yield* mtex.unwrite(1)

  yield* mtex.tex(`m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2`, 0)

  yield* mtex.write(1)

  yield* mtex.tex(`m_1 ( u_1 - v_1 ) = m_2 ( v_2 - u_2 )`, 1)
  yield* waitFor(2)
  yield* mtex.tex(
    math(
      `/frac{1}{2} m_1 u_1^2 + /frac{1}{2} m_2 u_2^2 = /frac{1}{2} m_1 v_1^2 + /frac{1}{2} m_2 v_2^2`,
    ),
    1,
  )
  yield* waitFor(0.5)
  yield* mtex.tex(math(`m_1 u_1^2 + m_2 u_2^2 = m_1 v_1^2 + m_2 v_2^2`), 1)
  yield* waitFor(0.5)
  yield* mtex.tex(math(`m_1 ( u_1^2 - v_1^2 ) = m_2 ( v_2^2 - u_2^2 )`), 1)
  yield* waitFor(1)
  yield* mtex.tex(
    math(
      `/frac{ m_1 ( u_1^2 - v_1^2 ) }{ m_1 ( u_1 - v_1 ) } = /frac{ m_2 ( v_2^2 - u_2^2 ) }{ m_2 ( v_2 - u_2 ) }`,
    ),
    1,
  )
  yield* waitFor(0.5)
  // yield* mtex.tex(math(`/frac{ m_1 ( u_1 - v_1 ) ( u_1 + v_1 ) }{ m_1 ( u_1 - v_1 ) } = /frac{ m_2 ( v_2 - u_2 ) ( v_2 + u_2 ) }{ m_2 ( v_2 - u_2 ) }`), 1)
  ;(yield* mtex.tex(
    math(
      `/frac{ /cancel{ m_1 ( u_1 - v_1 ) } ( u_1 + v_1 ) }{ /cancel{ m_1 ( u_1 - v_1 ) } } = /frac{ /cancel{ m_2 ( v_2 - u_2 ) } ( v_2 + u_2 ) }{ /cancel{ m_2 ( v_2 - u_2 ) } }`,
    ),
    1,
  ),
    mtex
      .childAs(0)
      .children()
      .map((x) => (x instanceof Line ? x.stroke(RED).end(0).zIndex(1) : null)))
  yield* all(
    ...mtex
      .childAs(0)
      .children()
      .map((x) => (x instanceof Line ? x.end(1, 0.25) : null)),
  )

  yield* waitFor(1)

  rubber.y(0).zIndex(2).fill(BG).size(0)

  yield* rubber.size(2000, 1)
  mtex.remove().dispose()

  rubber.remove()

  yield* waitFor(2)

  const system = new Pitex({
    tex: math(`\
/begin{align}
m_1 u_1 + m_2 u_2 &= m_1 v_1 + m_2 v_2 //
u_1 + v_1 &= v_2 + u_2
/end{align}`),
    fill: 'white',
    fontSize: 96
  })
  view.add(system)

  const tgt = system.childAs(0)

  // system.childAs(0).childAs(10).childAs<Path>(0).fill(RED)
  // system.childAs(0).childAs(15).childAs<Path>(0).fill(RED)

  yield* system.write(2)

  yield* waitFor(3)

  yield* all(
    ...tgt.childAs(10).children().map((path: Path) => path.fill(RED, 0.5)),
    ...tgt.childAs(15).children().map((path: Path) => path.fill(RED, 0.5))
  )

  yield* waitFor(6)

  yield* all(
    ...tgt.childAs(7).children().map((path: Path) => path.fill(BLUE, 0.5)),
    ...tgt.childAs(13).children().map((path: Path) => path.fill(BLUE, 0.5))
  )

  yield* waitFor(8)

  yield* all(
    ...tgt.childAs(7).children().flatMap((path: Path) => [path.stroke(path.fill()).fill(null, 0.5), path.lineWidth(40, 0.5)]),
    ...tgt.childAs(13).children().flatMap((path: Path) => [path.stroke(path.fill()).fill(null, 0.5), path.lineWidth(40, 0.5)])
  )

  yield* waitFor(1)

  yield* all(
    ...view.children().map(child => child.opacity(0, 1))
  )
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
