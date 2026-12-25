# NU-SPEC-004 — Geometric line primitives

**Status:** FOUNDATION-IMPLEMENTED / BROWSER-VERIFICATION-PENDING  
**Scope:** Point distance, infinite line, ray, and line segment in local XYZ coordinates.  
**Owner module:** `src/spatial/nu-spatial-core.js`  
**Studio surface:** `studio/index.html`

## 1. Mathematical contract

A point is a location, not a line. Two distinct points determine exactly one straight infinite line. The distance between them is a non-negative scalar and equals the length of the segment joining them.

For (A=(x_1,y_1,z_1)) and (B=(x_2,y_2,z_2)):

```text
delta = B - A
distance(A,B) = ||B-A||
direction = (B-A) / ||B-A||
P(t) = A + t * direction
```

The same model supports the three one-dimensional primitives:

| Primitive | Parameter domain | Meaning |
|---|---|---|
| `line` | `(-∞, +∞)` | Infinite in both directions |
| `ray` | `[0, +∞)` | Starts at A and passes through B |
| `segment` | `[0, distance(A,B)]` | Finite part from A to B |

If A and B coincide (within the engine's (10^{-12}) scene-unit degeneracy threshold), no unique direction exists and creation is rejected.

## 2. Data model

`NUGeometryPrimitive/1` is separate from the legacy `NUSpatialEntity/1` mesh model. It stores:
- `kind`: line, ray, or segment
- `origin`, `through`: input XYZ points
- `direction`: normalized XYZ direction vector
- `length`: Euclidean distance between input points
- `domain`: JSON-safe parameter interval; infinite bounds use the strings `-infinity` and `+infinity`
- `coordinateSystem`: right-handed local XYZ
- `unit`: scene-unit

The infinite extent is represented mathematically by the parameter domain, not by an infinitely large pair of coordinates. The Studio preview clips the display to a finite viewport; that visual clipping does not change the stored mathematical object.

## 3. Core API

- `NUSpatialCore.distance(A, B)`: Euclidean distance in 3D.
- `NUSpatialCore.createPrimitive(kind, A, B)`: create a line, ray, or segment.
- `NUSpatialCore.pointAt(primitive, t)`: evaluate a point at a valid parameter.
- `NUSpatialCore.validatePrimitive(primitive)`: validate schema, kind, finite coordinates, nonzero length, and normalized direction.

For 2D work, use the same API with z=0. The output remains XYZ so it composes with the existing spatial core.

## 4. Studio integration

The Spatial Workbench exposes three distinct tools:
- خط راست (line)
- نیم‌خط (ray)
- پاره‌خط (segment)

The existing point tool remains independent. Each new primitive is stored in the selected layer as a `spatial-*` item, and its primitive payload is preserved with the project data. Canvas and SVG renderers draw a finite preview of the infinite line/ray; the data contract retains the true unbounded domain.

## 5. Acceptance tests

1. Distance between [0,0,0] and [3,4,0] is 5.
2. Line through [0,0,0] and [0,0,2] has direction [0,0,1] and domain [-Infinity,+Infinity].
3. Ray from [1,2,3] through [1,2,5] evaluates t=4 to [1,2,7].
4. Segment between [0,0,0] and [3,4,0] has length 5 and evaluates t=5 to [3,4,0].
5. Segment rejects t>length; ray rejects t<0.
6. Coincident endpoints are rejected.
7. Primitive validation accepts valid line/ray/segment and rejects zero-length or non-unit direction data.
8. Save/load round-trip preserves `schema`, `kind`, `origin`, `direction`, `length`, and `domain`.
9. Studio preview shows a two-headed line, one-origin ray, and two-ended segment.
10. SVG export retains each primitive's visible geometry.

## 6. Deliberate limitations

- The current preview is a 2D Canvas/SVG projection of local XYZ, not a full 3D editor.
- There is not yet a point-snapping workflow or interactive endpoint editing for these primitives.
- Intersections, parallelism, perpendicularity, coplanarity, and line-line distance are future geometry operations.
- The infinite line and ray are rendered clipped to a finite viewport; do not infer a finite mathematical length from their preview.
- Browser runtime and export verification are still pending after deployment.

## 7. References

- OpenStax, *Contemporary Mathematics*, “Points, Lines, and Planes”: two points on a line; line, segment, and ray distinctions. https://openstax.org/books/contemporary-mathematics/pages/10-1-points-and-lines
- Khan Academy, “Lines, line segments, and rays review”: https://en.khanacademy.org/math/geometry-home/geometry-lines/geometry-lines-rays/a/lines-line-segments-and-rays-review
- Mathematics LibreTexts, “Basic Geometric Concepts”: https://math.libretexts.org/Bookshelves/Applied_Mathematics/Math_For_Liberal_Art_Students_2e_(Diaz)/06%3A_Geometry/6.01%3A_Basic_Geometric_Concepts

External references are research references; their formal source verification status in the separate knowledge library is not changed by this implementation.
