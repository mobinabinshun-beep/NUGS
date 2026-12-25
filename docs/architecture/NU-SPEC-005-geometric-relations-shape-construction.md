# NU-SPEC-005 — روابط هندسی و ساخت شکل

- شناسه: NU-SPEC-005
- نسخه: 0.1.0
- تاریخ: 2026-12-26
- وضعیت: PROPOSED / IMPLEMENTATION-NOT-STARTED
- مالک پیشنهادی: NUGS Spatial Core
- مرجع دانش: https://github.com/mobinabinshun-beep/Danesh-NU-Library-Repository-NUGS/blob/main/domains/geometric-relations-and-shape-construction-fa.md
- پیش‌نیاز: NU-SPEC-004 geometric line primitives

## 1. هدف

تعریف گام بعدی Spatial Core برای محاسبهٔ روابط میان primitiveها و ساخت شکل‌های دوبعدی/سه‌بعدی. این سند proposal است؛ تا زمانی که کد، تست و integration evidence ثبت نشده، قابلیت موجود تلقی نمی‌شود.

## 2. اصول غیرقابل‌مذاکره

1. Geometry data از renderer و pixel coordinates مستقل باشد.
2. هر entity دارای schema/version، dimension، coordinate space و units باشد.
3. عملیات محاسباتی pure و deterministic باشند؛ side effect در adapter انجام شود.
4. به‌جای boolean مبهم، relation/intersection با enum و diagnostics برگردد.
5. تلورانس scale-aware و قابل‌ردیابی باشد؛ مقایسهٔ float با صفر ممنوع.
6. Line/Ray/Segment domain حفظ شود.
7. polygon به ترتیب صریح vertexها نیاز دارد؛ مجموعهٔ unordered نقاط polygon نیست.
8. index validity، geometric validity، manifoldness و watertightness آزمون‌های جدا هستند.
9. renderer فقط از هندسهٔ canonical preview بسازد؛ preview مرجع هندسه نیست.
10. عملیات ناموفق باید state پروژه را تغییر ندهد.

## 3. قراردادهای دادهٔ پیشنهادی

### 3.1 Point2 / Point3

- Point2: [x,y]
- Point3: [x,y,z]
- مختصات finite؛ واحد و coordinateSpace از context یا metadata اجباری.

### 3.2 Relation result

فیلدهای پیشنهادی:
- schema: NUGeometryRelation/1
- relation: INTERSECTING | PARALLEL | COINCIDENT | PERPENDICULAR | SKEW | COLLINEAR | NONE | UNCERTAIN
- dimension: 2 | 3
- angleRadians?: number
- intersection?: Point2/Point3
- parameters?: {a:number,b:number}
- diagnostics: string[]
- tolerance: {absolute:number,relative:number}

relation باید دقیقاً با نوع ورودی معنا داشته باشد؛ مثلاً PERPENDICULAR ویژگی زاویه‌ای خطوط متقاطع است، نه جایگزین relation INTERSECTING.

### 3.3 Segment intersection result

- schema: NUGeometryIntersection/1
- kind: NONE | POINT | OVERLAP | DEGENERATE_INPUT | UNCERTAIN
- point?: Point2
- overlap?: {start:Point2,end:Point2}
- parameters?: {a:number|[number,number],b:number|[number,number]}
- diagnostics: string[]

### 3.4 Polygon

- schema: NUGeometryPolygon/1
- dimension: 2
- coordinateSpace: local | world
- units: string
- vertices: Point2[]
- closure: CLOSED
- winding: CCW | CW | UNKNOWN
- fillRule: NON_ZERO | EVEN_ODD
- holes?: Point2[][]
- validation: گزارش مشتق‌شده، نه دادهٔ مرجع قابل‌اعتماد بدون revalidation

برای v0.1 فقط حلقهٔ سادهٔ بدون سوراخ در عملیات build/triangulate اجباری است. schema می‌تواند holes را رزرو کند ولی پشتیبانی اجرایی را ادعا نمی‌کند.

## 4. APIهای پیشنهادی

- orientation2D(a,b,c)
- dot(a,b)
- cross2(a,b)
- angleBetween(a,b, mode)
- pointOnLine(point, primitive, tolerance)
- pointOnSegment(point, segment, tolerance)
- classifyLineRelation2D(a,b,tolerance)
- classifyLineRelation3D(a,b,tolerance)
- intersectSegments2D(a,b,tolerance)
- distancePointLine(point,line)
- buildPolygon(vertices, options)
- validatePolygon(polygon, options)
- polygonSignedArea(polygon)
- triangulateSimplePolygon(polygon)
- extrudePolygon(polygon, vector, options) — فاز بعد از polygon/mesh validation

APIهای پیشنهادی تا زمان پیاده‌سازی نباید در docs به‌عنوان موجود معرفی شوند.

## 5. رفتارهای دقیق

### 5.1 Orientation

خروجی enum:
- LEFT
- RIGHT
- COLLINEAR
- UNCERTAIN

برای نسخهٔ اولیه محاسبهٔ double مجاز است، مشروط به tolerance و tests. برای ورودی‌های ill-conditioned باید UNCERTAIN یا robust fallback داشته باشد، نه نتیجهٔ مطمئن ساختگی.

### 5.2 Segment intersection

باید تقاطع نقطه‌ای، تماس در انتها و هم‌پوشانی هم‌خط را از هم جدا کند. ورودی صفرطول به‌صورت degenerate گزارش شود. نتیجهٔ overlap باید دو سر بازهٔ مشترک را بدهد.

### 5.3 Polygon build/validate

- ورودی vertex order صریح است.
- حداقل سه رأس متمایز لازم است.
- حذف تکرار خودکار فقط با گزینهٔ explicit انجام شود.
- self-intersection، zero-length edge، near-zero area و duplicate consecutive vertices گزارش شوند.
- جهت winding محاسبه شود، نه حدس از جهت نمایش Canvas.
- simple polygon از self-intersecting closed path جدا شود.

### 5.4 Triangulation

نسخهٔ نخست فقط simple polygon بدون holes را بپذیرد. خروجی باید index-valid باشد، هر مثلث مساحت غیرصفر داشته باشد و مجموع مساحت مثلث‌ها با مساحت polygon در tolerance سازگار باشد. الگوریتم اولیه می‌تواند Ear Clipping باشد؛ انتخاب نهایی بعد از benchmark و review.

## 6. نقشهٔ UI برای Studio

### ابزارهای کاربردی
1. ساخت polyline با کلیک‌های متوالی؛ Enter یا دابل‌کلیک برای پایان مسیر.
2. بستن مسیر با snap به نقطهٔ اول یا دستور Close.
3. ویرایش vertex با drag و حفظ شناسهٔ vertex.
4. snap modes: grid، endpoint، midpoint، intersection، perpendicular foot و nearest point.
5. relation indicators: parallel، perpendicular، collinear، coincident و angle.
6. polygon inspector: vertex count، edge count، area، perimeter، winding، convex/concave، validation.
7. triangulation preview با نمایش شناسهٔ مثلث‌ها و گزارش مساحت.

### جداسازی داده از نمایش
- stroke width، color، antialias و pixel size صرفاً presentation metadata هستند.
- موقعیت vertexها در local/world units ذخیره شود.
- hit-testing از geometry query و camera transform استفاده کند؛ مختصات pixel نباید در مدل هندسه ذخیره شود.

## 7. اتصال MAYA

MAYA باید به‌جای اجرای ریاضیات با متن آزاد، operationهای مشخص را فراخوانی کند:
- geometry.relation.classify
- geometry.intersection.compute
- geometry.polygon.build
- geometry.polygon.validate
- geometry.polygon.triangulate
- mesh.topology.validate

هر فراخوانی شامل dimension، coordinateSpace، units، tolerance و schemaVersion باشد. عامل فقط intent را می‌سازد و توضیح می‌دهد؛ محاسبه و اعتبارسنجی در Spatial Core انجام می‌شود. هر عملیات destructive یا تغییر صحنه نیازمند confirmation/policy مستقل است.

## 8. Interchange با Autodesk Maya و DCCها

نگاشت مفهومی:
- Point/Vertex ↔ mesh vertex
- Edge ↔ mesh edge
- Face ↔ polygon face
- Mesh ↔ polygon mesh
- Curve/NURBS ↔ curve/surface entities مستقل

Adapter باید axis/handedness، units، transforms، vertex order، face winding، normals و persistent IDs را حفظ یا به‌صورت صریح تبدیل کند. صرف export یک آرایهٔ رأس/وجه، round-trip قابل‌اعتماد را ثابت نمی‌کند.

## 9. تست‌های پذیرش

### Unit
- orientation: left/right/collinear؛
- angle: 0، pi/2، pi؛
- parallel distinct و coincident؛
- perpendicular؛
- 3D skew؛
- segment proper crossing، endpoint touch، collinear disjoint، overlap؛
- point on segment inside/outside/endpoints.

### Polygon
- triangle؛
- rectangle؛
- concave polygon؛
- bow-tie self-intersecting؛
- duplicate consecutive vertices؛
- zero-length edge؛
- near-zero area؛
- reversed winding؛
- repeated first vertex at end with documented policy.

### Integration
- Canvas render from canonical polygon;
- save/load round-trip preserves vertices, ids, winding and units;
- undo/redo restores topology;
- failed build leaves document unchanged;
- screen-to-world mapping works under zoom/pan/rotation/DPR.

### Future mesh
- invalid indices؛
- boundary edges؛
- non-manifold edge (>2 incident faces)؛
- disconnected shells؛
- inconsistent winding؛
- watertightness and self-intersection independent tests.

## 10. Non-goals of v0.1

- full constraint solver؛
- robust exact arithmetic for all coordinate ranges؛
- polygon Boolean operations؛
- polygon holes triangulation؛
- 3D mesh Boolean؛
- NURBS and spline editing؛
- production Maya adapter؛
- GPU viewport or native renderer.

## 11. Release gates

- [ ] Research reviewed by math/geometry reviewer.
- [ ] API names and result schemas approved.
- [ ] Tolerance policy documented and tested.
- [ ] Unit tests pass.
- [ ] Property-based/randomized tests added for predicates.
- [ ] Browser integration tests pass.
- [ ] Project save/load round-trip verified.
- [ ] Maya/DCC adapter has round-trip evidence before claiming interoperability.
- [ ] User-facing labels distinguish available, preview, proposed and unsupported operations.

## 12. وضعیت پیاده‌سازی فعلی

در `src/spatial/nu-spatial-core.js` (نسخهٔ 1.2.0) اولین برش اجرایی اضافه شده است: `orientation2D`، `angleBetween2D`، `classifyLineRelation2D`، `intersectSegments2D`، `polygonSignedArea`، `buildPolygon` و `validatePolygon`. این APIها فعلاً 2D هستند؛ relationهای سه‌بعدی، triangulation، snapping، constraint solver، extrusion و adapterهای MAYA هنوز پیاده‌سازی نشده‌اند.

صفحهٔ آزمون مرورگری: `tests/spatial/geometry-relations.html`. این صفحه 16 آزمون پذیرش را تعریف می‌کند؛ تا اجرای واقعی در مرورگر، وضعیت نتایج باید PENDING گزارش شود.

## 13. Sources

- OpenStax geometry: https://openstax.org/books/contemporary-mathematics/pages/10-1-points-lines-and-planes
- Orientation predicate reference: https://www.cse.iitd.ac.in/~ssen/geomschool/kerber.pdf
- Autodesk polygon modeling: https://help.autodesk.com/cloudhelp/2026/ENU/Maya-Modeling/files/GUID-7941F97A-36E8-47FE-95D1-71412A3B3017.htm
- Autodesk polygon modeling overview: https://help.autodesk.com/view/MAYAUL/2026/ENU/?guid=GUID-5855E588-E3C9-4543-A152-989C1BCDDFE1
- Autodesk manifold/non-manifold: https://help.autodesk.com/view/MAYAUL/2025/ENU/?guid=GUID-8E97CEF7-1CFE-4838-B4B7-59F526E21AB2
- CGAL triangulation: https://doc.cgal.org/4.7/Triangulation_2/index.html
