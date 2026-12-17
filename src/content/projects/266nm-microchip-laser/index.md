---
title: "TEEM Photonics 266 nm microchip laser"
description: "A teardown of a passively Q-switched deep-UV microchip laser, and how a flat-flat cavity still makes a clean beam."
category: lasers
date: 2026-06-10
cover: ./overview.jpg
coverAlt: "TEEM Photonics 266 nm microchip laser, general view"
draft: false
---

The TEEM Photonics 266 nm microchip laser shown below is a passively Q-switched deep-UV laser with a pulse width of less than 1 ns. It operates in a single transverse mode even though both cavity mirrors are flat.

<figure>

![TEEM Photonics 266 nm microchip laser, general view](./overview.jpg)

<figcaption>FIG. 01 — General view.</figcaption>
</figure>

## The microchip

The microchip measures roughly 1 mm on each side and consists of a highly doped Nd:YVO₄ gain crystal bonded to a Cr⁴⁺:YAG saturable absorber. The latter acts as the passive Q-switch, giving a pulse width of about 500 ps at the fundamental wavelength of 1064 nm.

<figure>

![The laser block housing the microchip](./laser-block.jpg)

<figcaption>FIG. 04 — The laser block.</figcaption>
</figure>

## Resonator stability

Suppose I place two flat mirrors parallel to each other, 1 mm apart. A ray inclined by 1 mrad to the optical axis would move sideways by about 2 µm per round trip, so after 100 round trips it would hit the mirror 0.2 mm from where it started.

For an empty resonator with mirror spacing *L* and mirror radii of curvature *R*₁ and *R*₂, the [stability criterion](https://ocw.mit.edu/courses/6-974-fundamentals-of-photonics-quantum-electronics-spring-2006/e9852c138493233bc2813f683da5b199_gaussian_bem_res.pdf#page=7) is usually expressed in terms of the two parameters

**g₁ = 1 − L/R₁** and **g₂ = 1 − L/R₂**.

The interior of the stable region is given by 0 &lt; g₁g₂ &lt; 1. For two flat mirrors both radii of curvature are infinite, so g₁g₂ = 1, which puts the plane-parallel resonator right on the stability boundary.

In this laser the GRIN lens in Fig. 02 focuses the light from the pump diode into the Nd:YVO₄ crystal. The crystal heats up more in the center of the pump spot than at its periphery, producing a [thermal lens](https://www.pi4.uni-stuttgart.de/publications/files/2016_opteng_trkyilmaz.pdf#page=3) which can provide the focusing needed to stabilize the 1064 nm resonator.

The [gain of each transverse mode](https://research-portal.st-andrews.ac.uk/en/publications/guiding-effects-in-ndyvo4-microchip-lasers-operating-well-above-t/) also depends on how well it overlaps the pumped volume, so a small, well-centered pump spot can favor the fundamental transverse mode (TEM₀₀).

<figure>

![Pump block, top-down view](./pump-block.jpg)

<figcaption>FIG. 05 — Pump block (top-down).</figcaption>
</figure>

## From 1064 nm to the deep UV

The 1064 nm fundamental is frequency-converted in two stages: second-harmonic generation to 532 nm, then fourth-harmonic generation (SHG of the 532 nm) to 266 nm. A set of harmonic separators then reflects only the 266 nm, dumping the residual 1064 and 532.

<figure>

![Rough component divisions along the beam](./components.jpg)

<figcaption>FIG. 02 — Rough component divisions: pump diode, GRIN focusing lens, SHG and 4th-harmonic stages, and the harmonic separators (reflect 266 nm only).</figcaption>
</figure>

<figure>

![Harmonic-separator assembly, front view](./harmonic-separator.jpg)

<figcaption>FIG. 03 — Harmonic-separator assembly (front).</figcaption>
</figure>

<figure>

![Annotated beam path with component notes](./beam-path-annotated.jpg)

<figcaption>FIG. 06 — Annotated beam path, with the microchip, etalon, and conversion stages marked.</figcaption>
</figure>

<table class="spec-table">
  <tr><td>Output</td><td>266 nm (4th harmonic of 1064 nm)</td></tr>
  <tr><td>Gain / Q-switch</td><td>Highly-doped Nd:YVO₄ bonded to Cr⁴⁺:YAG (passive, saturable-absorber)</td></tr>
  <tr><td>Pulse width</td><td>~500 ps</td></tr>
  <tr><td>Microchip size</td><td>~1 mm³ (≈1 mm per edge)</td></tr>
  <tr><td>Cavity</td><td>Plane-parallel Fabry-Pérot resonator at 1064 nm (TEM₀₀)</td></tr>
  <tr><td>Conversion</td><td>1064 → 532 (SHG) → 266 nm (4HG); separators reflect 266 nm only</td></tr>
</table>
