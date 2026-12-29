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
Serve the static site directory over HTTP; the runtime has no dependencies. Node24 runs npm test. Independent tests cover every rank and every input level (21,504 comparisons), plus every field, size and integer offset (1,184,256 pixels) and history. Hosted browser checks verify real rectangle fills, counts, keyboard/touch controls, source/draft isolation and responsive layouts. These are planned gates until actual hosted results are recorded.

## Boundaries and attribution
Official [ImageMagick ordered dithering reference](https://imagemagick.org/command-line-options/) is conceptual context only; no copied maps, implementation, artwork or text. The fields, interface, SVG graphic, code and fixtures are original. NASA Space Apps Create Your Own Challenge is broad independent educational inspiration, not an affiliation or entry. No uploaded images, image editing service, printing specifications, physical measurements, personal data, storage, external runtime or audio.

See [security](SECURITY.md), [contributing](CONTRIBUTING.md), [support](SUPPORT.md) and [notice](NOTICE.md). Public source availability does not grant a distribution license.
