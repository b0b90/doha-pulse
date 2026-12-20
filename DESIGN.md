# Design notes

- Palette from Qatar Airways' public site: maroon `#5C0931` (brand), `#662046` (hover),
  greys `#5E6A71` (secondary text) and `#818A8F` (borders only), background `#F7F7F7`.
  Green/amber/red are station status colours only, never decoration.
- Pattern: eight-point star tile (`public/pattern.svg`) on maroon bands and pink panels.
- Hero: drawn Doha-style skyline with a moving charge pulse (stops with Reduce Motion).
- Type: Readex Pro for text in both scripts; Reem Kufi for large Arabic display lines.
- Layout uses logical CSS properties so Arabic (RTL) pages mirror correctly.
- We share Qatar Airways' colours only: never their logo, name or imagery.
