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
  
  const ptx = new Pitex({
    tex: math(`v_1 - u_1 = ( ( u_2 - u_1 ) /cdot /hat{n} ) /hat{n}`),
    fontSize: 96,
    fill: 'white'
  })
  view.add(ptx)

  yield* ptx.write(1)

  yield* waitFor(30)
})
