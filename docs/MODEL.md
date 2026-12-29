# Ordered threshold model

The field is 16×16 with coordinates x,y from 0 through 15. Gradient v=17x; radial is max(0,255−16(|2x−15|+|2y−15|)); stripes split x into four blocks with values 38,102,166,230; checker alternates 48 and208 across 4×4 blocks; black=0 and white=255. Each value gets the selected integer offset and clamps to [0,255]. The source receipt describes this adjusted field, not raw pre-offset data.

Starting with a single rank zero, recursively tile quadrants with 4×rank+0,2,3,1 (top-left, top-right, bottom-left, bottom-right). Valid sizes 2,4,8. Local rank at pixel x,y is matrix[y mod n][x mod n]. The strict midpoint criterion 2n²v > (2r+1)255 yields white 255, otherwise black 0. No rounding needed. An independent test constructs ranks from low-to-high coordinate bits and computes the integer cutoff floor((r+0.5)255/n²)+1. Edge intensity zero produces all black; 255 all white.

Each SVG rectangle has geometry 10×10, x=10(x coordinate), y=10(y coordinate), exact solid encoded grayscale fill. Source, applied binary and draft binary each have 256 rectangles. Rank table and applied receipt update only on Apply. Count = number of white pixels, coverage = count/256, source and screen average = sum/256, signed error = screen average−source average. These are not physical light/ink metrics.

Draft and applied states are distinct immutable snapshots. Apply records only distinct state; history caps at32; Undo restores previous applied state and replaces draft. Reset clears history. Nothing persists.
