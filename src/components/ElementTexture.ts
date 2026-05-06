import { WebGLConvertible } from '@motion-canvas/core'

export class ElementTexture implements WebGLConvertible {
  constructor(private canvas: HTMLCanvasElement) {}

  toUniform(gl: WebGL2RenderingContext): WebGLTexture {
    const tex = gl.createTexture()!
    gl.bindTexture(gl.TEXTURE_2D, tex)

    // Flip Y to match WebGL coordinate system
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)

    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA, // internal format
      256,
      256, // explicit dimensions
      0, // border
      gl.RGBA, // format
      gl.UNSIGNED_BYTE, // type
      this.canvas, // source
    )

    // Use LINEAR instead of mipmap filtering first to isolate the issue
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT)

    const err = gl.getError()
    if (err !== gl.NO_ERROR) console.error('WebGL texture error:', err)

    return tex
  }
}
