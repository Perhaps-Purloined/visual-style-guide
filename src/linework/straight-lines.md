# Straight Lines

## Easy case: horizontal and vertical lines

For horizontal and vertical lines, the pixels align perfectly with the grid. A horizontal line from (0,0) to (10,0) simply occupies the pixels (0,0), (1,0), ..., (10,0). Similarly, a vertical line from (0,0) to (0,10) occupies the pixels (0,0), (0,1), ..., (0,10). These lines do not require any stepping and are straightforward to render accurately on a pixel grid.

## Slightly harder case: basic diagonal lines

For diagonal lines, the pixels cannot align perfectly with the grid unless the slope is exactly 1 or -1. A line from (0,0) to (10,5) must "step" in both the x and y directions, resulting in a staircase-like pattern. This stepping is necessary to approximate the desired line on a discrete pixel grid.

| Angle  | Slope inverse | Pattern         | Pattern description                                            | Visual effect       | Typical use                                       |
|--------|---------------|-----------------|----------------------------------------------------------------|---------------------|---------------------------------------------------|
| 45     | 1:1           | 1x1-1x1-1x1-1x1 | One pixel per column and row                                   | Perfect diagonal    | Roofs, swords, flags, diagonal folds              |
| 26.565 | 2:1           | 2x1-2x1-2x1-2x1 | Two-pixel-wide segments arranged in a rising staircase pattern | Smooth gentle slope | Cheek lines, the leading edge of a wing           |
| 63.435 | 1:2           | 1x2-1x2-1x2-1x2 | Two-pixel-tall segments arranged in a rising staircase pattern | Smooth steep slope  | Steep roof edges, narrow contours, vertical folds |
|        |               |                 |                                                                |                     |                                                  |

## Harder case: diagonal lines with arbitrary angles and slope inverses

### A note on slope inverse

In mathematics, slope is typically defined as the ratio of the vertical change to the horizontal change between two points on a line or "rise over run." However, in pixel art, it is often more convenient to use the inverse of the slope, which is the ratio of the horizontal change to the vertical change ("run over rise").

$$
m_{\mathrm{inv}} = \frac{\text{run}}{\text{rise}} \quad (\text{Slope inverse})
$$

This is because pixel grids are discrete, and the slope inverse directly relates to the stepping pattern needed to approximate the line accurately.

### Relationship between slope inverse and angle

#### From angle to slope inverse

The angle of a diagonal line is related to the inverse slope through the arccotangent function. Specifically, the angle $\theta$ (in degrees) can be obtained from the slope inverse $m_{\mathrm{inv}}$ as such:

$$
\theta = \operatorname{arccot}(m_{\mathrm{inv}}) = \operatorname{arccot}\left(\frac{\text{run}}{\text{rise}}\right)
$$

If your calculator doesn't have an arccot function, you can use the relationship $\operatorname{arccot}(x) = \arctan\left(\frac{1}{x}\right)$ to compute the angle instead or $\theta = \arctan\left(\frac{\text{rise}}{\text{run}}\right)$.

#### From slope inverse to angle

Obtaining the slope inverse from the angle is a bit more tricky because the slope inverse is in the form of a ratio of integers rather than a single number ("run over rise").

<details>
<summary>How do you turn an angle into run:rise ratios?</summary>

First calculate the inverse slope of the angle:

$$
m_{\mathrm{inv}} = \cot(\theta) = \frac{\text{run}}{\text{rise}}
$$

For most angles, this value is not an exact integer ratio. To find a suitable run:rise ratio, we can use a special representation of real numbers called **continued fractions**, which allows us to approximate the inverse slope with ratios of integers.

This representation uses **partial quotients** to build a sequence of integer coefficients that approximate the inverse slope as a ratio of integers.

For example, an inverse slope of $1.7320508$ can be written as the continued fraction

$$
1.7320508 \approx
1 + \cfrac{1}{
  1 + \cfrac{1}{
    2 + \cfrac{1}{
      1 + \cfrac{1}{2 + \cdots}
    }
  }
}
= \underbrace{[1; 1, 2, 1, 2, \ldots]}_{\text{continued fraction notation}}
$$

The numbers 1,1,2,1,2,... are the partial quotients of the continued fraction, which are used to build the integer ratios that approximate the inverse slope.

Cutting off this nested fraction at different depths produces progressively more detailed integer ratios for the staircase.

Here's how we got there:

$$
1.7320508 = 1 + 0.7320508 \quad (\text{extracting the integer part})
$$

$$
0.7320508 \approx \frac{1}{1.3660254} \quad (\text{representing as an inverse})
$$

With this, we get approximation

$$
1.7320508 \approx 1 + \frac{1}{1.3660254} \quad (\text{the integer part is the partial quotient})
$$

$$
1 + \frac{1}{1.3660254} = [1; ...] \quad (\text{the continued fraction starts with 1})
$$

We can continue the process for 1.3660254 by extracting its integer part and representing the remainder as an inverse:

$$
1.3660254 = 1 + 0.3660254 \quad (\text{extracting the integer part})
$$

$$
0.3660254 \approx \frac{1}{2.7320508} \quad (\text{representing as an inverse})
$$

$$
1.3660254 \approx 1 + \frac{1}{2.7320508} \quad (\text{the integer part is the partial quotient})
$$

$$
1.7320508 \approx
1 + \cfrac{1}{
  1 + \cfrac{1}{
    2.7320508
  }
} = [1; 1, ...]
$$

and so on, we can continue this process to generate the full continued fraction representation of the slope inverse.

</details>

### Continued-fractions calculator for slope inverse

This continued fractions calculator turns the angle into the real-valued slope inverse and then finds progressively better integer ratios, which approximate the slope inverse of the line. A small denominator gives a simple, coarse pixel staircase, while a larger denominator permits a finer approximation at the cost of a less obvious step pattern.

<div class="continued-fraction-calculator" data-continued-fraction-calculator>
  <div class="continued-fraction-controls">
    <label for="linework-angle">
      Angle
      <span class="continued-fraction-control-row">
        <input id="linework-angle" data-angle type="number" min="0" max="90" step="0.001" value="26.565">
        <span>degrees</span>
      </span>
    </label>
    <label for="linework-max-denominator">
      Maximum rise
      <span class="continued-fraction-control-row">
        <input id="linework-max-denominator" data-max-denominator type="number" min="1" max="256" step="1" value="32">
        <span>pixels</span>
      </span>
    </label>
    <label for="linework-run-rise">
      Run:rise
      <span class="continued-fraction-control-row">
        <select id="linework-run-rise" data-ratio></select>
      </span>
    </label>
  </div>

  <dl class="continued-fraction-results" aria-live="polite">
    <div>
      <dt>Inverse slope</dt>
      <dd data-inverse-slope></dd>
    </div>
    <div>
      <dt>Continued fraction</dt>
      <dd data-continued-fraction></dd>
    </div>
    <div>
      <dt>Approximated angle</dt>
      <dd data-approximated-angle></dd>
    </div>
    <div>
      <dt>Angular error</dt>
      <dd data-angular-error></dd>
    </div>
  </dl>

  <figure class="continued-fraction-preview">
    <canvas data-preview width="720" height="280" role="img" aria-label="Pixel staircase for the selected line angle"></canvas>
    <figcaption>Each filled square is one pixel in the selected run:rise staircase.</figcaption>
  </figure>
</div>

The run:rise menu contains nearby reduced ratios, including the continued-fraction convergents and intermediate convergents, that do not exceed the selected maximum rise. The closest available ratio is selected automatically after an angle or maximum-rise change, and you can then choose a simpler or more detailed staircase. The `0°` and `90°` cases are handled as horizontal and vertical lines rather than as finite continued fractions.

## Credits

The content is largely based on:

* <https://art-pia.com/guide-outline-en.html>
* <https://github.com/AnastasiyaW/codex-claude-code-config/blob/main/skills/creative/pixel-art-studio/references/01-techniques.md>
