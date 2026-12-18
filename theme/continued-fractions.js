(() => {
  "use strict";

  const MAX_TERMS = 20;
  const EPSILON = 1e-10;

  function greatestCommonDivisor(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);

    while (b !== 0) {
      const remainder = a % b;
      a = b;
      b = remainder;
    }

    return a;
  }

  function continuedFraction(value) {
    const terms = [];
    let remainder = value;

    for (let index = 0; index < MAX_TERMS; index += 1) {
      const nearestInteger = Math.round(remainder);
      if (Math.abs(remainder - nearestInteger) < EPSILON) {
        remainder = nearestInteger;
      }

      const term = Math.floor(remainder);
      terms.push(term);
      const fractionalPart = remainder - term;

      if (fractionalPart < EPSILON) {
        return { terms, truncated: false };
      }

      remainder = 1 / fractionalPart;
    }

    return { terms, truncated: true };
  }

  function intermediateConvergents(terms, maximumDenominator) {
    let numeratorBeforePrevious = 0;
    let numeratorPrevious = 1;
    let denominatorBeforePrevious = 1;
    let denominatorPrevious = 0;
    const candidates = new Map();

    for (const term of terms) {
      for (let multiplier = 1; multiplier <= term; multiplier += 1) {
        const numerator =
          multiplier * numeratorPrevious + numeratorBeforePrevious;
        const denominator =
          multiplier * denominatorPrevious + denominatorBeforePrevious;

        if (denominator > maximumDenominator) {
          break;
        }

        if (denominator > 0) {
          const divisor = greatestCommonDivisor(numerator, denominator);
          const reducedNumerator = numerator / divisor;
          const reducedDenominator = denominator / divisor;
          candidates.set(
            `${reducedNumerator}:${reducedDenominator}`,
            {
              numerator: reducedNumerator,
              denominator: reducedDenominator,
            },
          );
        }
      }

      const numerator = term * numeratorPrevious + numeratorBeforePrevious;
      const denominator = term * denominatorPrevious + denominatorBeforePrevious;
      numeratorBeforePrevious = numeratorPrevious;
      numeratorPrevious = numerator;
      denominatorBeforePrevious = denominatorPrevious;
      denominatorPrevious = denominator;
    }

    return [...candidates.values()];
  }

  function addRatioDetails(option, angle) {
    const approximatedAngle =
      Math.atan2(option.denominator, option.numerator) * 180 / Math.PI;

    return {
      ...option,
      approximatedAngle,
      angularError: Math.abs(angle - approximatedAngle),
    };
  }

  function nearbyRatios(inverseSlope, maximumDenominator) {
    const candidates = new Map();

    for (let denominator = 1; denominator <= maximumDenominator; denominator += 1) {
      const scaledSlope = inverseSlope * denominator;
      const numerators = [
        Math.max(0, Math.floor(scaledSlope)),
        Math.round(scaledSlope),
        Math.ceil(scaledSlope),
      ];

      for (const rawNumerator of new Set(numerators)) {
        const divisor = greatestCommonDivisor(rawNumerator, denominator);
        const numerator = rawNumerator / divisor;
        const reducedDenominator = denominator / divisor;
        candidates.set(`${numerator}:${reducedDenominator}`, {
          numerator,
          denominator: reducedDenominator,
        });
      }
    }

    return [...candidates.values()];
  }

  function usefulRatioOptions(options, angle) {
    const byRatio = new Map(
      options
        .map((option) => addRatioDetails(option, angle))
        .map((option) => [
          `${option.numerator}:${option.denominator}`,
          option,
        ]),
    );
    const detailedOptions = [...byRatio.values()];
    const simplest = [...detailedOptions]
      .sort((left, right) =>
        left.denominator - right.denominator
        || left.numerator - right.numerator,
      )
      .slice(0, 8);
    const closest = [...detailedOptions]
      .sort((left, right) =>
        left.angularError - right.angularError
        || left.denominator - right.denominator,
      )
      .slice(0, 16);

    return [...new Map(
      [...simplest, ...closest].map((option) => [
        `${option.numerator}:${option.denominator}`,
        option,
      ]),
    ).values()]
      .sort((left, right) =>
        left.denominator - right.denominator
        || left.numerator - right.numerator,
      );
  }

  function chooseClosestRatio(options) {
    return options.reduce(
      (closest, option) =>
        option.angularError < closest.angularError ? option : closest,
    );
  }

  function calculate(angle, maximumDenominator) {
    if (angle === 0) {
      const option = {
        numerator: 1,
        denominator: 0,
        approximatedAngle: 0,
        angularError: 0,
      };
      return {
        inverseSlope: Infinity,
        terms: [],
        truncated: false,
        options: [option],
        ...option,
      };
    }

    if (angle === 90) {
      const option = {
        numerator: 0,
        denominator: 1,
        approximatedAngle: 90,
        angularError: 0,
      };
      return {
        inverseSlope: 0,
        terms: [0],
        truncated: false,
        options: [option],
        ...option,
      };
    }

    const radians = angle * Math.PI / 180;
    const inverseSlope = 1 / Math.tan(radians);
    const expansion = continuedFraction(inverseSlope);
    const options = usefulRatioOptions([
      ...intermediateConvergents(expansion.terms, maximumDenominator),
      ...nearbyRatios(inverseSlope, maximumDenominator),
    ], angle);
    const selected = chooseClosestRatio(options);

    return {
      inverseSlope,
      terms: expansion.terms,
      truncated: expansion.truncated,
      options,
      ...selected,
    };
  }

  function formatContinuedFraction(terms, truncated) {
    if (terms.length === 0) {
      return "not finite";
    }

    if (terms.length === 1) {
      return `[${terms[0]}]`;
    }

    const suffix = truncated ? ", …" : "";
    return `[${terms[0]}; ${terms.slice(1).join(", ")}${suffix}]`;
  }

  function bresenhamPoints(run, rise) {
    const points = [];
    const steps = Math.max(run, rise);

    if (steps === 0) {
      return [{ x: 0, y: 0 }];
    }

    for (let index = 0; index <= steps; index += 1) {
      points.push({
        x: Math.round((run * index) / steps),
        y: Math.round((rise * index) / steps),
      });
    }

    return points;
  }

  function resizePreview(canvas) {
    const bounds = canvas.getBoundingClientRect();
    const pixelRatio = window.devicePixelRatio || 1;
    const width = Math.max(1, Math.round(bounds.width * pixelRatio));
    const height = Math.max(1, Math.round(bounds.height * pixelRatio));

    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
  }

  function drawPreview(canvas, numerator, denominator) {
    resizePreview(canvas);
    const context = canvas.getContext("2d");
    const width = canvas.width;
    const height = canvas.height;
    const pixelRatio = window.devicePixelRatio || 1;
    const padding = Math.round(24 * pixelRatio);
    const columns = numerator + 1;
    const rows = denominator + 1;
    const minimumCellSize = Math.ceil(pixelRatio);
    const rawCellSize = Math.min(
      (width - padding * 2) / columns,
      (height - padding * 2) / rows,
    );
    const cellSize = Math.max(
      minimumCellSize,
      Math.floor(rawCellSize / minimumCellSize) * minimumCellSize,
    );
    const drawingWidth = columns * cellSize;
    const drawingHeight = rows * cellSize;
    const originX = Math.floor((width - drawingWidth) / 2);
    const originY = Math.floor((height + drawingHeight) / 2);

    context.clearRect(0, 0, width, height);
    context.fillStyle = "#f3e5c4";
    context.fillRect(0, 0, width, height);

    context.strokeStyle = "rgba(92, 67, 43, 0.18)";
    context.lineWidth = 1;

    for (let x = originX; x <= originX + columns * cellSize; x += cellSize) {
      context.beginPath();
      context.moveTo(x + 0.5, originY - rows * cellSize);
      context.lineTo(x + 0.5, originY);
      context.stroke();
    }

    for (let y = originY - rows * cellSize; y <= originY; y += cellSize) {
      context.beginPath();
      context.moveTo(originX, y + 0.5);
      context.lineTo(originX + columns * cellSize, y + 0.5);
      context.stroke();
    }

    context.fillStyle = "#8f3f32";
    for (const point of bresenhamPoints(numerator, denominator)) {
      context.fillRect(
        originX + point.x * cellSize,
        originY - (point.y + 1) * cellSize,
        cellSize,
        cellSize,
      );
    }
  }

  function readNumber(input, fallback) {
    const value = Number(input.value);
    return Number.isFinite(value) ? value : fallback;
  }

  function initializeCalculator(calculator) {
    const angleInput = calculator.querySelector("[data-angle]");
    const maximumInput = calculator.querySelector("[data-max-denominator]");
    const ratioInput = calculator.querySelector("[data-ratio]");
    const inverseSlopeOutput = calculator.querySelector("[data-inverse-slope]");
    const continuedFractionOutput = calculator.querySelector("[data-continued-fraction]");
    const angleOutput = calculator.querySelector("[data-approximated-angle]");
    const errorOutput = calculator.querySelector("[data-angular-error]");
    const canvas = calculator.querySelector("[data-preview]");
    let selectedOption;

    const renderSelection = (option) => {
      selectedOption = option;
      angleOutput.textContent = `${option.approximatedAngle.toFixed(3)}°`;
      errorOutput.textContent = `${option.angularError.toFixed(6)}°`;
      canvas.setAttribute(
        "aria-label",
        `Pixel staircase with a run of ${option.numerator} and rise of ${option.denominator}`,
      );
      drawPreview(canvas, option.numerator, option.denominator);
    };

    const updateOptions = () => {
      const angle = Math.min(90, Math.max(0, readNumber(angleInput, 26.565)));
      const maximumDenominator = Math.min(
        256,
        Math.max(1, Math.round(readNumber(maximumInput, 32))),
      );
      const result = calculate(angle, maximumDenominator);

      inverseSlopeOutput.textContent = Number.isFinite(result.inverseSlope)
        ? result.inverseSlope.toFixed(6)
        : "∞";
      continuedFractionOutput.textContent = formatContinuedFraction(
        result.terms,
        result.truncated,
      );

      ratioInput.replaceChildren(
        ...result.options.map((option) => {
          const element = document.createElement("option");
          element.value = `${option.numerator}:${option.denominator}`;
          element.textContent =
            `${option.numerator}:${option.denominator} — `
            + `${option.approximatedAngle.toFixed(3)}°, `
            + `error ${option.angularError.toFixed(6)}°`;
          element.selected =
            option.numerator === result.numerator
            && option.denominator === result.denominator;
          element.ratioOption = option;
          return element;
        }),
      );
      renderSelection(result);
    };

    ratioInput.addEventListener("change", () => {
      renderSelection(ratioInput.selectedOptions[0].ratioOption);
    });
    angleInput.addEventListener("input", updateOptions);
    maximumInput.addEventListener("input", updateOptions);
    updateOptions();

    const redraw = () => {
      if (selectedOption) {
        drawPreview(
          canvas,
          selectedOption.numerator,
          selectedOption.denominator,
        );
      }
    };
    window.addEventListener("resize", redraw);

    if ("ResizeObserver" in window) {
      new ResizeObserver(redraw).observe(canvas);
    }
  }

  document
    .querySelectorAll("[data-continued-fraction-calculator]")
    .forEach(initializeCalculator);

  window.continuedFractionCalculator = Object.freeze({
    calculate,
    continuedFraction,
  });
})();
