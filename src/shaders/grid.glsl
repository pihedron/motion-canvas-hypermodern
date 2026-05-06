#version 300 es

precision mediump float;

uniform vec2 u_resolution;
uniform float u_time;
uniform vec4 u_gridColor;
uniform vec4 u_backgroundColor;
uniform float u_gridSpacing;
uniform float u_lineWidth;
uniform float u_stagger;
uniform float u_lineStagger;
uniform float u_opacity;

out vec4 outColor;

void main() {
    // Apply time offset to create sweeping animation
    vec2 offsetCoord = gl_FragCoord.xy - u_time * u_gridSpacing;
    vec2 grid = mod(offsetCoord, u_gridSpacing);
    
    // Calculate distance to nearest grid line
    float distX = min(grid.x, u_gridSpacing - grid.x);
    float distY = min(grid.y, u_gridSpacing - grid.y);
    
    // Create grid lines
    float lineX = smoothstep(u_lineWidth, 0.0, distX);
    float lineY = smoothstep(u_lineWidth, 0.0, distY);
    
    // Calculate which line each pixel belongs to
    float verticalLineIndex = floor(gl_FragCoord.x / u_gridSpacing);
    float horizontalLineIndex = floor(gl_FragCoord.y / u_gridSpacing);
    
    // Calculate total animation duration needed
    float numVerticalLines = u_resolution.x / u_gridSpacing;
    float numHorizontalLines = u_resolution.y / u_gridSpacing;
    float totalAnimationTime = (numVerticalLines + numHorizontalLines) * u_lineStagger + u_stagger;
    
    // Normalize time so animation completes at t=1
    float normalizedTime = u_time * totalAnimationTime;
    
    // Per-line staggering: each line starts at a slightly different time
    float verticalLineDelay = verticalLineIndex * u_lineStagger;
    float horizontalLineDelay = horizontalLineIndex * u_lineStagger;
    
    // Grow lines based on axis-aligned distance with staggering
    float timeVertical = normalizedTime - verticalLineDelay;
    float timeHorizontal = normalizedTime - u_stagger - horizontalLineDelay;
    
    // Apply ease-out cubic easing to individual line growth
    float easedTimeVertical = 1.0 - pow(1.0 - clamp(timeVertical, 0.0, 1.0), 3.0);
    float easedTimeHorizontal = 1.0 - pow(1.0 - clamp(timeHorizontal, 0.0, 1.0), 3.0);
    
    // Scale growth to fill screen with eased time
    float maxVerticalGrowth = easedTimeVertical * u_resolution.y;
    float maxHorizontalGrowth = easedTimeHorizontal * u_resolution.x;
    
    // Apply growth masks: only show lines that have "grown" to this point
    float growthMaskVertical = step(0.0, maxVerticalGrowth - gl_FragCoord.y);
    float growthMaskHorizontal = step(0.0, maxHorizontalGrowth - gl_FragCoord.x);
    
    float gridMask = max(lineX * growthMaskVertical, lineY * growthMaskHorizontal);
    
    // Transparent background, grid lines with controlled opacity
    vec4 color = mix(vec4(u_backgroundColor.rgb, 0.0), vec4(u_gridColor.rgb, u_gridColor.a * u_opacity), gridMask);
    
    outColor = color;
}