# Dot Screen Register

A local mathematical study of ordered dithering. Turn original grayscale patterns into binary pixels using a repeating rank matrix and an exact comparison. Compare applied source, applied binary output, and independently drafted binary output.

![Original dot register illustration](site/art/register.svg)

[Open the study](https://brajesh31-dev.github.io/dot-screen-register/) · [Model](docs/MODEL.md) · [Sources](docs/PROVENANCE.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Testing](docs/TESTING.md)

## Explore the proof
Choose a grayscale field, 2×2, 4×4 or 8×8 matrix and integer brightness offset from −128 to +128. The six deterministic fields are horizontal gradient, radial staircase, four stripes, checker, black and white. The source image is the offset-adjusted 16×16 grayscale plane. The applied and draft binary images are actual SVG pixel rectangles. A binary pixel is either 0 or 255; white coverage counts 255 pixels out of 256. Draft changes never alter the applied source, matrix or screen until Apply. Undo restores the previous applied snapshot, Reset returns to gradient/4×4/0. Presets remain drafts until explicitly applied.

| Specimen | White samples | Source average | Screen average |
|---|---:|---:|---:|
| Gradient, 4×4, 0 | 136 | 127.50 | 135.47 |
| Radial, 8×8, +20 | 60 | 61.56 | 59.77 |
| Stripes, 2×2, −30 | 96 | 104.00 | 95.63 |
| Black, 4×4, 0 | 0 | 0 | 0 |
| White, 4×4, 0 | 256 | 255 | 255 |

The rank matrix is generated recursively from one zero. Four quadrants multiply the smaller rank by four and add 0,2,3,1 respectively. All ranks from zero through n²−1 occur exactly once. For each clamped source value v and local rank r, the binary output is 255 exactly when 2n²v > (2r+1)255, otherwise zero. The midpoint threshold is represented entirely with integer arithmetic. This is an encoded numerical model, not calibrated light, ink coverage, color management, screen printing or print preparation. Signed error is the binary average minus source average, not absolute error or a quality metric.

```mermaid
flowchart TD
 A[Draft field and offset] --> B[Clamp synthetic intensity]
 C[Draft rank size] --> D[Generate ranks]
 B --> E[Exact integer threshold]
 D --> E
 E --> F[Draft binary 256 SVG pixels]
 F --> G[Apply]
 G --> H[Applied source, ranks, screen, receipts]
 H --> I[Undo or reset]
```

## Run and verify
Serve the static site directory over HTTP; the runtime has no dependencies. Node24 runs npm test. Independent tests cover every rank and every input level (21,504 comparisons), plus every field, size and integer offset (1,184,256 pixels) and history. Hosted browser checks verify real rectangle fills, counts, keyboard/touch controls, source/draft isolation and responsive layouts. Hosted and direct results are recorded below.

## Boundaries and attribution
Official [ImageMagick ordered dithering reference](https://imagemagick.org/command-line-options/) is conceptual context only; no copied maps, implementation, artwork or text. The fields, interface, SVG graphic, code and fixtures are original. NASA Space Apps Create Your Own Challenge is broad independent educational inspiration, not an affiliation or entry. No uploaded images, image editing service, printing specifications, physical measurements, personal data, storage, external runtime or audio.

See [security](SECURITY.md), [contributing](CONTRIBUTING.md), [support](SUPPORT.md) and [notice](NOTICE.md). Public source availability does not grant a distribution license.

## Verified deployment evidence — 29 December 2026 UTC

- [Live study](https://brajesh31-dev.github.io/dot-screen-register/) and [source checkpoint](https://github.com/brajesh31-dev/dot-screen-register/commit/2490820eac033077f072e2119bc8681d4276f74a), 26 tracked files. [Pages verification and deployment](https://github.com/brajesh31-dev/dot-screen-register/actions/runs/52489599957) succeeded with the model and four-width/two-motion hosted browser matrix. The candidate's three V8 model suites passed 2,394,739 assertions (21,504 rank/intensity comparisons and source/binary verification for 1,184,256 pixels, plus aggregate and state tests). Independently, the published model matched all 4,626 field-size-offset settings and 1,184,256 pixels against explicit mathematical rank tables and a normalized fractional threshold, separate from the production recursive and integer threshold formulas. There was no local filesystem browser execution claim.
- Direct public browser: three actual SVG rasters each had 256 rectangles. Initial gradient/4/0 actual source first RGB values 0,17,34,51, valid rank table and binary count 136 (53.13%). Draft radial8/+20 yielded 60 white pixels and left 136 applied; Apply switched actual source/raster and matrix to 8 rows, Undo restored 136. Native slider Home (−128) and End (+128) produced draft counts 40 and 224 without changing applied. Stripes2/−30 actually yielded 96 white and two rank rows, source 104.00, screen 95.63, signed error −8.38. Black and white presets applied actual 0 and 256 white rectangles respectively, zero signed error, and Reset restored 136 with history zero. Screenshot rendering and desktop no-horizontal-overflow observed, no app-origin browser errors.
- [CodeQL](https://github.com/brajesh31-dev/dot-screen-register/actions/runs/52489599760) succeeded, actual 4/4 JavaScript, 2/2 Actions and 1/1 HTML files scanned and results uploaded. Four GitHub alert lists showed zero open alerts; main only, zero open PRs/issues at inspection. These are observed results, not a guarantee of security, color calibration or physical output. No package, registry or license grant asserted.
