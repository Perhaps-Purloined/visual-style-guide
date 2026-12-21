# Step Patterns

Most often, a good step pattern is the one where each step smoothly transitions into the next one.

## Simple Repeating Step Patterns

The simplest step patterns are repeated `n`-pixel-wide steps or `m`-pixel-high steps arranged in a staircase-like formation.

<center>
<img
    src="https://raw.githubusercontent.com/Perhaps-Purloined/visual-style-guide/refs/heads/main/theme/2-pixel-wide-step.png"
    alt="a straight line made of 2-pixel-wide steps"
    width="384"
    height="192"
    style="image-rendering: pixelated;"
>
</center>
<p style="text-align: right;">A straight line made of 2-pixel-wide steps</p>

## Alternating Step Patterns

However, repeating alternation of step sizes can help achieve the desired angle more accurately without sacrificing the appearance of smoothness (too much).

<center>
<img
    src="https://raw.githubusercontent.com/Perhaps-Purloined/visual-style-guide/refs/heads/main/theme/1-2-pixel-wide-alternating-steps.png"
    width="576"
    height="384"
    style="image-rendering: pixelated;"
    alt="a straight line made of alternating 1- and 2-pixel-wide steps">
</center>
<p style="text-align: right;">A straight line made of alternating 2- and 1-pixel-wide steps</p>

## "Mathy" step patterns

You can also use mathematical sequences for step patterns, such as...

### Fibonacci Step Pattern

<center>
<img
    src="https://raw.githubusercontent.com/Perhaps-Purloined/visual-style-guide/refs/heads/main/theme/fibonacci.png"
    width="528"
    height="176"
    style="image-rendering: pixelated;"
    alt="a straight line made of steps with width following the Fibonacci sequence">
</center>
<p style="text-align: right;">A straight line made of steps with width following the Fibonacci sequence</p>

### Arithmetic Step Pattern

<center>
<img
    src="https://raw.githubusercontent.com/Perhaps-Purloined/visual-style-guide/refs/heads/main/theme/arithm-progression.png"
    width="516"
    height="176"
    style="image-rendering: pixelated;"
    alt="a straight line made of steps with width following an arithmetic sequence">
</center>
<p style="text-align: right;">A straight line made of steps with width following an arithmetic sequence</p>

### Geometric Step Pattern

<center>
<img
    src="https://raw.githubusercontent.com/Perhaps-Purloined/visual-style-guide/refs/heads/main/theme/geom-progression.png"
    width="504"
    height="88"
    style="image-rendering: pixelated;"
    alt="a straight line made of steps with width following a geometric sequence">
</center>
<p style="text-align: right;">A straight line made of steps with width following a geometric sequence</p>

## Connecting lines

### Symmetry

Let's say you want to draw a rounded corner. If you want a smooth connection, one good way to achieve that is to bridge the lines that you want to connect from both ends **symmetrically**.

### Turning and inflection points

In addition to **symmetry**, you can also control **monotonicity** and **concavity** through **turning points** and **inflection points**. **Turning points** and **inflection point** define the flow of curves and poor **choice of turning points** and **inflection points** may break their flow, creating incidental **jaggies**.

> A turning point in math is a point on a graph where a curve reverses direction - switching from rising to falling (a local maximum) or falling to rising (a local minimum).

> An inflection point is a point on a curve where its concavity changes - switching from concave up (curving like a cup, slope increasing) to concave down (curving like an upside-down cup, slope decreasing), or vice versa. At a smooth inflection point, the tangent line typically crosses through the curve rather than staying on one side.

<center>
<img
    src="https://mathsathome.com/wp-content/uploads/2021/11/definition-of-a-stationary-point-1024x580.png"
    width="707"
    height="401"
    alt="Illustration for turning and inflection points">
</center>

## Connecting multiple points

In computer graphics, connecting multiple points smoothly is a solved problem.

Smooth curves could be defined as smooth functions.

And composite Bezier splines are smooth curves derived from smooth functions that pass through chosen points.

**TODO: make a tool for Bezier curves or find it in Aseprite/Libresprite or implement one for Libresprite using De Casteljau's algorithm**
