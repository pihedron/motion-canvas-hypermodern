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
  const ball = new Circle({
    fill: BLUE,
    size: 200,
    scale: 0,
  })

  view.add(ball)

  yield* ball.scale(1, 1)
  yield* waitFor(1)

  const velvec = new Line({
    points: [
      [0, 0],
      [200, 0],
    ],
    end: 0,
    stroke: 'white',
    lineWidth: 0,
    endArrow: true,
    lineCap: 'round',
  })

  view.add(velvec.rotation(45))

  const u_1 = new Pitex({
    tex: `u_{1n}`,
    fontSize: 64,
    fill: 'white',
    morpher: morph(),
  })

  view.add(u_1.x(220))

  yield* all(u_1.write(1), velvec.end(1, 1), velvec.lineWidth(8, 1))

  yield* waitFor(2)

  const tanvec = new Line({
    points: [
      [0, 0],
      [200, 0],
    ],
    end: 0,
    stroke: 'white',
    lineWidth: 8,
    endArrow: true,
    lineCap: 'round',
  })

  view.add(tanvec.rotation(-45))

  yield* all(tanvec.end(1, 1), u_1.tex(`u_{1t}`, 1), u_1.y(-100, 1))

  yield* waitFor(1)

  yield* all(u_1.tex(`u_1 = u_{1t} + u_{1n}`, 1), u_1.position([400, 0], 1))

  yield* waitUntil('simpler')

  const group = new Node({})
  group.add(view.children())
  view.add(group)

  yield group.scale(0.75, 2, easeOutExpo)

  const bbox = new Rect({
    stroke: 'white',
    lineWidth: 8,
    width: 1920 * 0.75,
    height: 1080 * 0.75,
    end: 0,
  })

  view.add(bbox)

  yield* bbox.end(1, 1)

  yield* waitUntil('go back')

  yield* all(...view.children().map((child) => child.opacity(0, 1)))

  view.removeChildren()
  group.removeChildren()

  yield* waitFor(1)

  const formula = new Pitex({
    tex: math(`m_2 v_1 + m_1 v_1 + m_2 u_1 = m_1 u_1 + 2 m_2 u_2`),
    fill: 'white',
    fontSize: 64,
    // morpher: morph()
  })

  view.add(formula)

  yield* formula.write(1)
  yield* waitFor(2)
  yield* formula.tex(
    math(`m_2 v_1 + m_1 v_1 + m_2 u_1 - m_1 u_1 = 2 m_2 u_2`),
    1,
  )
  yield* waitUntil('subtract')
  yield* formula.tex(
    math(`m_2 v_1 + m_1 v_1 - m_2 u_1 - m_1 u_1 = 2 m_2 u_2 - 2 m_2 u_1`),
    1,
  )
  yield* waitUntil('factorise')
  yield* formula.tex(
    math(`v_1 ( m_1 + m_2 ) - u_1 ( m_1 + m_2 ) = 2 m_2 ( u_2 - u_1 )`),
    1,
  )
  yield* formula.tex(
    math(`( m_1 + m_2 ) ( v_1 - u_1 ) = 2 m_2 ( u_2 - u_1 )`),
    1,
  )
  yield* waitFor(2)
  yield* all(
    formula.tex(
      math(`v_1 - u_1 = /frac { 2 m_2 } { m_1 + m_2 } ( u_2 - u_1 )`),
      1,
    ),
    formula.scale(1.5, 1),
  )

  yield* waitUntil('proportional')
  yield* all(formula.scale(1, 1), formula.y(-400, 1))

  const other = new Circle({
    fill: RED,
    size: 200,
    scale: 0,
    position: [-600, 300],
  })

  view.add(other).add(ball.opacity(1).scale(0))

  yield* all(other.scale(1, 1), ball.scale(1, 1))

  const parent = formula.childAs(0) as Node
  const path2 =
    'M109 429Q82 429 66 447T50 491Q50 562 103 614T235 666Q326 666 387 610T449 465Q449 422 429 383T381 315T301 241Q265 210 201 149L142 93L218 92Q375 92 385 97Q392 99 409 186V189H449V186Q448 183 436 95T421 3V0H50V19V31Q50 38 56 46T86 81Q115 113 136 137Q145 147 170 174T204 211T233 244T261 278T284 308T305 340T320 369T333 401T340 431T343 464Q343 527 309 573T212 619Q179 619 154 602T119 569T109 550Q109 549 114 549Q132 549 151 535T170 489Q170 464 154 447T109 429Z'

  const mpath =
    'M21 287Q22 293 24 303T36 341T56 388T88 425T132 442T175 435T205 417T221 395T229 376L231 369Q231 367 232 367L243 378Q303 442 384 442Q401 442 415 440T441 433T460 423T475 411T485 398T493 385T497 373T500 364T502 357L510 367Q573 442 659 442Q713 442 746 415T780 336Q780 285 742 178T704 50Q705 36 709 31T724 26Q752 26 776 56T815 138Q818 149 821 151T837 153Q857 153 857 145Q857 144 853 130Q845 101 831 73T785 17T716 -10Q669 -10 648 17T627 73Q627 92 663 193T700 345Q700 404 656 404H651Q565 404 506 303L499 291L466 157Q433 26 428 16Q415 -11 385 -11Q372 -11 364 -4T353 8T350 18Q350 29 384 161L420 307Q423 322 423 345Q423 404 379 404H374Q288 404 229 303L222 291L189 157Q156 26 151 16Q138 -11 108 -11Q95 -11 87 -5T76 7T74 17Q74 30 112 181Q151 335 151 342Q154 357 154 369Q154 405 129 405Q107 405 92 377T69 316T57 280Q55 278 41 278H27Q21 284 21 287Z'
  const eqpath =
    'M56 237T56 250T70 270H369V420L370 570Q380 583 389 583Q402 583 409 568V270H707Q722 262 722 250T707 230H409V-68Q401 -82 391 -82H389H387Q375 -82 369 -68V230H70Q56 237 56 250Z'

  yield* other.position([-200, 100], 1)
  yield* all(
    ...(
      parent
        .children()
        .filter(
          (child) =>
            child instanceof Rect ||
            (child.children().length == 2 &&
              child.childAs<Path>(0)?.data() == mpath) ||
            (child instanceof Path && [path2, eqpath].includes(child.data())),
        )
        .flatMap((child) =>
          child.children().length ? child.children() : child,
        ) as Path[]
    ).map((child) => child.fill(YELLOW, 1)),
  )

  yield* waitUntil('will work')
  yield* all(
    ball.opacity(0, 1),
    other.opacity(0, 1),
    formula.y(0, 1),
    ...formula.reset('white', 1),
  )

  yield* waitUntil('final edit')
  yield* all(
    formula.tex(
      math(`v_1 - u_1 = /frac { 2 m_2 } { m_1 + m_2 } ( u_2 - u_1 ) /cdots`),
      1,
    ),
  )

  const edgeColor = new Color(GREEN)
  const fillColor = new Color(BG)
  const glowColor = new Color(GREEN)
  const fogColor = new Color(BG)

  const voxels = new Rect({
    size: view.size(),
    shaders: {
      fragment: voxelShader,
      uniforms: {
        mouseX: 0.0,
        uSpeed: 0.5,
        uHeight: 6.0,
        uLookAhead: 10.0,
        uTilt: 0.0,
        uEdgeColor: edgeColor,
        uFillColor: fillColor,
        uGlowColor: glowColor,
        uFogColor: fogColor,
      },
    },
  })

  view.add(voxels.opacity(0).zIndex(-1))

  yield* voxels.opacity(0.5, 1)
  
  yield* waitUntil('change')
  yield* all(formula.unwrite(1), voxels.opacity(0, 1))

  voxels.remove()
  other.position(Math.SQRT1_2 * other.size().x)

  yield* all(ball.opacity(1, 1), other.opacity(1, 1))

  view.add(tanvec.end(0).lineWidth(0).rotation(45).endArrow(false).lineDash([16, 16]))

  yield* all(
    tanvec.end(1, 1),
    tanvec.lineWidth(8, 1)
  )

  view.add(velvec.end(0).lineWidth(0).rotation(0))

  yield* waitFor(3)

  yield* all(
    velvec.end(1, 1),
    velvec.lineWidth(8, 1)
  )

  yield* waitFor(1)

  yield* all(
    velvec.rotation(45, 1),
    velvec.end(Math.SQRT1_2, 1)
  )
  
  yield* waitFor(3)

  group.add(ball).add(other).add(velvec).add(tanvec)
  view.add(group.opacity(1).scale(1))
  
  yield* group.rotation(-45, 1)

  yield* waitFor(2)

  const dbl = new Line({
    points: [[0, 200], [0, -200]],
    startArrow: true,
    endArrow: true,
    start: 0.5,
    end: 0.5,
    lineWidth: 8,
    stroke: 'white'
  })

  view.add(dbl.x(-400))

  yield* all(
    dbl.start(0, 1),
    dbl.end(1, 1)
  )

  yield* waitUntil('hence')

  const iftext = new Spletters({})
  iftext.edit('If momentum is conserved in all dimensions,', { ...preset, fontSize: 48 })
  const thentext = new Spletters({})
  thentext.edit('the system obeys conservation of momentum.', { ...preset, fontSize: 48 })
  view.add(iftext.y(350)).add(thentext.y(400))

  yield* iftext.show(1)
  yield* thentext.show(1)

  yield* waitUntil('project vector')
  yield* all(
    dbl.start(0.5, 1),
    dbl.end(0.5, 1),
    group.scale(0, 1),
    iftext.hide(1),
    thentext.hide(1)
  )

  yield* waitFor(2)
})
