---
title: "Sanderson Prism DIC Microscope"
description: "I used a strip of polycarbonate bent between four pins to add differential interference contrast to a reflected light microscope."
category: microscopy
date: 2026-12-17
cover: ./cover.webp
coverAlt: "The Sanderson prism microscope on its breadboard next to a laptop showing the camera image"
sharing:
  image: ./fringes-share.jpg
  alt: "Colored fringes in the polycarbonate Sanderson prism between crossed polarizers"
---

<div class="dic-article">

I wanted to look at thin films and small surface defects in reflected light. A shallow scratch in a polished piece of metal can be several times wider than the resolution limit of the microscope and still be quite difficult to see. The bottom of the scratch may reflect just as much light as the rest of the surface.

Light reflected off the bottom of the scratch has a slightly longer way to go. [Differential interference contrast (DIC) microscopy](https://www.microscopyu.com/techniques/dic/reflected-light-dic-microscopy) makes use of this difference in optical path length to make the edges of the scratch visible.

I already had a camera, an adjustable tube lens and an objective, so the main component I was missing was the DIC prism. For reference, I found an [Olympus U-DICR](https://microscopemarketplace.com/products/olympus-microscope-u-dicr-dic-nomarski-prism-for-reflected-light) listed for $2,500, which is the price for just a singular prism.

In 2005, [S. R. Sanderson](https://doi.org/10.1063/1.2132271) showed that a transparent bar under bending stress could split light into two orthogonally polarized beams, much like a Wollaston prism. In 2020, [Rathi et al.](https://opg.optica.org/ao/abstract.cfm?uri=ao-59-11-3404) used two bent strips of polycarbonate in a transmitted light DIC microscope.

Since the light in my setup passes through the prism twice, I could get away with just one. I cut a 6″ × 1″ strip off a sheet of ¼″ polycarbonate and bent it between four pins in a 3D printed holder. The strip cost less than a dollar and I didn't have to grind or polish either face. Turning a screw changes the bend in the strip and with it the splitting angle. This allowed me to use the same prism with my 5×, 10× and 20× objectives.

I've put the STEP and STL files for the prism holder on **Printables**.<br>
<https://www.printables.com/model/1963291-sanderson-prism-dic-microscope>

<figure class="dic-photo">
  <a href="/media/sanderson-prism/fringes.webp"><img src="/media/sanderson-prism/fringes.webp" srcset="/media/sanderson-prism/fringes-small.webp 860w, /media/sanderson-prism/fringes.webp 1920w" sizes="min(92vw, clamp(47rem, 66vw, 56rem))" width="1920" height="1086" alt="Loaded polycarbonate bar with straight colored fringes in the central window and curved fringes near the supports" fetchpriority="high"></a>
  <figcaption>Fig. 1. The Sanderson prism between crossed polarizers. The microscope looks through the center of the strip, where the fringes are fairly straight.</figcaption>
</figure>

## How does DIC work?

Say the scratch is 20 nm deep. At normal incidence in air the light travels an extra 20 nm on the way down and another 20 nm on the way back. For green light at 550 nm, those [40 nm of extra travel](https://engineering.purdue.edu/QuantumOptics/publications/2023/mst_34_2_025202.pdf#page=2) already amount to a phase difference of about 26°.

The microscope compares the phase of the light coming from two closely spaced points on the sample. In transmitted light you can use it to look at [live cells](https://www.quekett.org/wp-content/uploads/2021/01/Rathi-DIC-plastic-Sanderson-prisms.pdf) without having to stain them. In [reflected light](https://www.microscopyu.com/techniques/dic/reflected-light-dic-microscopy) it's useful for inspecting polished surfaces, coatings and semiconductor devices.

If both points are at the bottom of the scratch, the extra 40 nm are common to both beams and make no contribution to the phase difference. The 26° calculated above apply when one point is at the bottom of the scratch and the other is on the surrounding surface. At the opposite edge the sign of the phase difference is reversed.

The resulting image looks remarkably like a surface illuminated from one side. If you rotate the sample by 90°, a scratch that was quite prominent can practically disappear, since the two points now lie along the scratch and are at more or less the same height.

## The optical setup

<figure class="dic-photo">
  <a href="/media/sanderson-prism/microscope.webp"><img src="/media/sanderson-prism/microscope.webp" srcset="/media/sanderson-prism/microscope-small.webp 860w, /media/sanderson-prism/microscope.webp 1920w" sizes="min(92vw, clamp(47rem, 66vw, 56rem))" width="1920" height="1440" alt="The assembled microscope on the breadboard with the camera image on a laptop" loading="lazy" decoding="async"></a>
  <figcaption>Fig. 2. The microscope on its stand with the sample on an XYZ stage.</figcaption>
</figure>

I used an LED for illumination. The light passes through a linear polarizer and is coupled into the microscope via the beam splitter that's already in the barrel of the zoom optics. The DIC prism sits between the beam splitter and the objective.

With the incident polarization at 45° to the principal axes of the prism, the two orthogonally polarized components have equal amplitudes. They leave the prism at a very small angle to one another. The objective focuses them onto two slightly displaced spots on the sample. The distance between these spots is called the **shear**.

In a conventional transmitted light DIC microscope the prism on the condenser side splits the beams and a second prism on the objective side recombines them. In my setup the light returns through the same objective, so I can use a single prism to split and recombine the beams.

The two components are still polarized perpendicular to each other after recombination. An analyzer in front of the camera projects both onto the same polarization axis so they can interfere.

The prism also lets me introduce a phase difference of my own, called the **bias**. At zero bias, the two edges of the scratch give the same intensity even though the phase differences have opposite signs. With a quarter wave of bias, one edge gets brighter than the background and the other gets darker. If you reverse the bias, the bright and dark edges swap places and the scratch appears to be a ridge. I've included [a calculation of the intensities at both edges](#a-few-numbers) below.

The 20 nm scratch is an example, assuming the spots fall on opposite sides of a step in the same reflecting material. With a [thin film](https://www.ub.edu/javaoptics/docs_applets/Doc_FilmEn.html), reflections from the two interfaces interfere. Changing the thickness or refractive index of the film can change the phase of the reflected light. I wouldn't try to read a step height off the gray values in one of these images.

## Making the prism

A Wollaston prism consists of two wedges of birefringent material, usually crystalline quartz, with their optical axes oriented perpendicular to each other. In a [Nomarski prism](https://www.microscopyu.com/techniques/dic/reflected-light-dic-microscopy) one of the crystal axes is inclined so that the plane in which the beams appear to split can be outside the prism. This comes in handy when the back focal plane of the objective is somewhere inside the objective.

To give you an idea of the angles involved, [Rathi et al. report about 69 µrad](https://www.quekett.org/wp-content/uploads/2021/01/Rathi-DIC-plastic-Sanderson-prisms.pdf#page=2) for the Olympus U-DICTS they used for comparison. Over a meter of free space that angle would add all of 69 µm to the separation of the two beams. Making a pair of shallow quartz wedges, orienting the crystal axes, polishing and cementing the wedges and mounting the assembly in an adjustable slider is quite a bit of work.

By adjusting the load on their polycarbonate bar, Rathi et al. set the splitting angle to about 65 µrad, quite close to that of the Olympus prism.

<figure class="dic-photo">
  <a href="/media/sanderson-prism/sheet-stress.webp"><img src="/media/sanderson-prism/sheet-stress.webp" srcset="/media/sanderson-prism/sheet-stress-small.webp 860w, /media/sanderson-prism/sheet-stress.webp 1920w" sizes="min(92vw, clamp(47rem, 66vw, 56rem))" width="1920" height="1440" alt="A strip of polycarbonate held in front of a polarized display" loading="lazy" decoding="async"></a>
  <figcaption>Fig. 3. A quick check of the polycarbonate before mounting it. An LCD makes for a convenient source of polarized light.</figcaption>
</figure>

If you've ever looked at a piece of injection molded plastic in front of an LCD through a pair of polarized sunglasses, you've probably seen the colored patterns due to stresses frozen into the plastic. For this application I'd much prefer as little of that as possible to start with, as I'd like to introduce the stress myself and have some control over it.

Some of the residual stress introduced by cutting the polycarbonate, as seen in picture A towards the end of this article, could be relieved by annealing the strip. This would require a temperature-controlled oven capable of maintaining a temperature of around 120 °C, which is already beyond the capabilities of many consumer 3D printer heated beds. Even at temperatures somewhat below the glass transition temperature of polycarbonate, I'd be concerned about leaving an imprint on either of the optical surfaces.

<figure class="dic-photo">
  <a href="/media/sanderson-prism/bar-and-pins.webp"><img src="/media/sanderson-prism/bar-and-pins.webp" srcset="/media/sanderson-prism/bar-and-pins-small.webp 860w, /media/sanderson-prism/bar-and-pins.webp 1920w" sizes="min(92vw, clamp(47rem, 66vw, 56rem))" width="1920" height="1148" alt="Four gauge pins and a polycarbonate bar in the printed tray" loading="lazy" decoding="async"></a>
  <figcaption>Fig. 4. Trial fit of the bar and pins. The pins are still full length here.</figcaption>
</figure>

The pins bend the strip edgewise, with the light passing through the ¼″ thickness of the polycarbonate. If I bent it the way you'd normally bend a ruler, each ray would pass through material in tension and then material in compression. To a first approximation the two contributions would cancel.

<details class="dic-math">
<summary>Why bend the strip edgewise?</summary>
<figure class="dic-photo">
  <div class="dic-pair dic-rays">
    <a href="/media/sanderson-prism/edgewise.webp"><img src="/media/sanderson-prism/edgewise.webp" width="677" height="461" alt="Edgewise bend. Each ray stays at one longitudinal stress through the thickness, but the stress differs from ray to ray." loading="lazy"></a>
    <a href="/media/sanderson-prism/flatwise.webp"><img src="/media/sanderson-prism/flatwise.webp" width="458" height="461" alt="Flatwise bend. Each ray passes through both tension and compression." loading="lazy"></a>
  </div>
  <figcaption>Cross sections through the middle of the strip. The arrows show the direction of the light, with red indicating tension and blue compression. In the first drawing, moving the beam across the strip changes the retardation. In the second, each ray goes through both halves of the bend. The thickness is exaggerated in both drawings.</figcaption>
</figure>
</details>

I was curious how much force I was putting on the two inner pins in Fig. 1. I figured I could work it out from the spacing of the fringes, except that in the green channel of the picture the first two dark bands are 6.75 mm apart and the last two only 3.35 mm.

The strip was already birefringent before I put it in the holder (see picture A below). Allowing for that in the calculation, I get an estimate of **about 75 N per inner pin**. I didn't measure the force, and I don't know how evenly distributed the residual stress was in this particular piece of polycarbonate.

<figure id="figure-5">
  <div class="dic-photo" id="strip-static">
    <a href="/media/sanderson-prism/four-point-bending.svg"><img src="/media/sanderson-prism/four-point-bending.svg" width="1000" height="550" alt="Calculated bending stress at 11.2 N per pin, with the upper edge in compression and the lower edge in tension." loading="lazy"></a>
    <small>The drawing shows the 11.2 N design load. The interactive comparison requires JavaScript and the stress field.</small>
  </div>
  <div class="strip-sim" hidden>
    <div class="strip-load"><label for="strip-force">Load per inner pin</label><input id="strip-force" type="range" min="0" max="80" step="0.1" value="11.2" aria-describedby="strip-estimate"><output for="strip-force" id="strip-newtons">11.2 N</output></div>
    <div id="strip-estimate">The estimate of 75 N per pin from Fig. 1 is well above the 29.2 N per pin I modeled for the lever.</div>
    <div class="strip-options" role="group" aria-label="Load examples">
      <button type="button" data-load="11.2">11.2 N <span>Lever model</span></button>
      <button type="button" data-load="53.3">53.3 N <span>Four gaps</span></button>
      <button type="button" data-load="63.1">63.1 N <span>Three gaps</span></button>
      <button type="button" data-load="75" data-residual>≈75 N <span>Fig. 1 estimate</span></button>
    </div>
    <div class="strip-settings">
      <label><input type="checkbox" id="strip-residual"> Residual birefringence</label>
      <label><input type="checkbox" id="strip-green"> Green channel / 546 nm</label>
      <label for="strip-view">Full strip <select id="strip-view"><option value="crossed" selected>Fringes at 45°</option><option value="parallel">Fringes at 0°</option><option value="stress">Bending stress</option></select></label>
    </div>
    <div class="strip-windows">
      <div><span id="strip-photo-label">Fig. 1 · Center window</span>
        <div class="strip-crop">
          <img src="/media/sanderson-prism/window.webp" width="320" height="254" alt="Center window in the photograph, corrected for perspective. The upper bands are further apart." loading="lazy">
          <img hidden src="/media/sanderson-prism/window-green.webp" width="320" height="254" alt="Green channel of the same photograph, with ticks at the five dark bands." loading="lazy">
        </div>
      </div>
      <div><span id="strip-model-label">Simulation · 45°</span><canvas id="strip-model" width="320" height="254" role="img" aria-labelledby="strip-model-label" aria-describedby="strip-values"></canvas></div>
    </div>
    <div class="strip-map">
      <canvas id="strip-field" width="762" height="127" role="img" aria-label="With the polarizer at 45 degrees, the bands curve towards the outer pins."></canvas>
      <svg viewBox="0 0 762 207" aria-hidden="true">
        <g fill="#868785" stroke="#262826" stroke-width="1.5">
          <circle cx="231" cy="24" r="15.875"/><circle cx="531" cy="24" r="15.875"/>
          <circle cx="36" cy="183" r="15.875"/><circle cx="726" cy="183" r="15.875"/>
        </g>
        <g stroke="#262826" fill="none" stroke-width="1.8">
          <path d="M253 24H328M434 24H509M58 183H320M442 183H704"/>
          <rect x="301" y="40" width="160" height="127" stroke="white" stroke-width="4" stroke-dasharray="7 6"/>
          <rect x="301" y="40" width="160" height="127" stroke-dasharray="7 6"/>
        </g>
        <g fill="#16181a" text-anchor="middle" font-family="Arial,sans-serif" font-size="24"><text x="381" y="32">60 mm</text><text x="381" y="191">138 mm</text></g>
      </svg>
    </div>
    <div id="strip-legend"><span>−5 MPa</span><span>0</span><span>+5 MPa</span></div>
    <div id="strip-values" aria-live="polite" aria-atomic="true"></div>
    <div id="strip-context"></div>
  </div>
  <figcaption>Fig. 5. I vibecoded a little simulator to show how the stress-induced fringes change with the load on the pins. The dashed box marks the 32 mm wide opening in the tray. Select the Fig. 1 estimate and switch the residual birefringence on and off to see what happens to the spacing of the fringes.</figcaption>
</figure>
<script defer src="/media/sanderson-prism/fringes.js?v=2"></script>

<details class="dic-math" id="fringe-estimate">
<summary>How I estimated the load from Fig. 1</summary>

[Rathi et al.](https://www.quekett.org/wp-content/uploads/2021/01/Rathi-DIC-plastic-Sanderson-prisms.pdf#page=3) plotted the intensity of the red channel across their prism. I did something similar with the green channel of Fig. 1. I corrected for perspective using the center window in the tray and the 25.4 mm width of the strip for scale, then took the median intensity over the middle 12 mm of each row. I smoothed the resulting profile with a Gaussian (σ = 0.18 mm). The white ticks in the green channel view mark the five minima.

### Counting the fringes

The four lower minima span 11.65 mm, giving an average spacing of 3.88 mm over three intervals. Including the uppermost one gives 18.4 mm over four intervals, or 4.60 mm.

With a force *F* on each inner pin, the [bending moment between them](https://courses.washington.edu/mengr354/jenkins/notes/appendB.pdf#page=75) is *Fa*, where *a* = (138 − 60)/2 = 39 mm. For a strip of width *w* and thickness *t*, the second moment of area is *I* = *tw*³/12. Measuring *y* downwards from the centerline of the strip, the longitudinal stress is approximately

<p class="dic-equation">σₓ = Fa y / I</p>

In this part of the strip the other in-plane stresses are small. If all the birefringence is due to bending, the change in longitudinal stress between successive dark fringes in monochromatic light is one material fringe value *f*<sub>σ</sub> divided by *t*. Substituting the fringe spacing *p* for the change in *y* gives

<p class="dic-equation">F = f<sub>σ</sub> w³ / (12 a p)</p>

I used [7 MPa·mm per fringe at 546 nm](https://courses.washington.edu/mengr354/jenkins/notes/appendB.pdf#page=74), the value tabulated for PSM-1 polycarbonate. With the dimensions of my strip this works out to about 245 N·mm divided by the fringe spacing. Depending on whether I count three or four gaps I get 63.1 or 53.3 N per pin. I've included both in Fig. 5 so you can see how poorly a set of equally spaced fringes fits the photograph.

### Allowing for the birefringence of the unloaded strip

The midpoint between the dark bands at −9.10 and +2.30 mm is 3.40 mm above the middle of the strip. I get exactly the same midpoint for the two bright bands at −7.15 and +0.35 mm. If the retardation goes through a minimum somewhere around there, I could be counting the same fringe order twice.

I tried fitting the positions of the bands assuming the unloaded strip had a uniform birefringence with its axes at some angle to the length of the strip. I expressed the retardation in wavelengths (fringe order *n*) and resolved the initial birefringence into two components, *A* along the strip and *P* at 45° to it. Bending adds to the first component. In the middle of the strip this gives

<p class="dic-equation">n(y) = √[(A + by)² + P²]</p>

<p class="dic-equation">b = 12 a F / (f<sub>σ</sub> w³)</p>

<figure class="dic-photo">
  <a href="/media/sanderson-prism/fringe-fit.svg"><img src="/media/sanderson-prism/fringe-fit.svg" width="720" height="480" loading="lazy" alt="Green channel profile and fitted fringe order across the strip. The first and third dark bands fall on either side of the minimum and are both assigned order 2."></a>
  <figcaption>Position measured downwards from the middle of the strip in Fig. 1. The dots mark the dark bands and the open circles the bright ones. The dashed line marks the minimum of the fitted curve.</figcaption>
</figure>

I assigned orders 2, 1, 2, 3 and 4 to the five dark bands and 2½, 1½, 1½, 2½, 3½ and 4½ to the bright ones. A least squares fit gives *A* ≈ 1.05, |*P*| ≈ 0.95 and *b* ≈ 0.304 mm⁻¹. This puts the minimum 3.44 mm above the centerline and gives an estimated 74.5 N per inner pin, which I've rounded to **75 N** in the simulator.

I have no way of telling from the center window how much of the slope was there to begin with. If *A* already increased by 0.047 fringes/mm from top to bottom, for example, I'd get the same fit with only 63 N per pin. I also haven't calibrated the sheet I bought, and the green channel of my phone camera covers quite a range of wavelengths.

</details>

<details class="dic-math" id="fringe-simulation">
<summary>How the simulator calculates the fringes</summary>

For the full strip I used a plane stress finite element model with 0.2 mm square elements, assuming a Young's modulus of 2.3 GPa and a Poisson's ratio of 0.37. I scaled the stresses with the load and limited the color scale to ±5 MPa so the high stresses right under the pins wouldn't wash out the rest of the plot.

For bending alone the [stress-optic law](https://courses.washington.edu/me557/optics/photoelasticity.pdf#page=19) gives the optical path difference Γ from the two principal stresses. At 546 nm the stress-optic coefficient *C* = λ / *f*<sub>σ</sub> works out to 7.8 × 10⁻⁵ MPa⁻¹. For [crossed linear polarizers](https://faculty.washington.edu/nsniadec/ME354/W11/photoelas.pdf#page=8), with the incident intensity measured just after the first polarizer, I get

<p class="dic-equation">Γ = Ct (σ₁ − σ₂)</p>

<p class="dic-equation">I<sub>out</sub> / I<sub>in</sub> = sin²(2θ) sin²(πΓ / λ)</p>

Here θ is the angle between the first polarizer and one of the optical axes. With just the bending stress, the axes between the inner pins are nearly parallel and perpendicular to the length of the strip. If I line the polarizer up with the strip, sin²(2θ) is practically zero here. Further out, the axes turn and you can still see the fringes.

To include the residual birefringence I add the two components from the fit to the contributions from the calculated stresses at each point. Taking *x* along the strip and *y* downwards, σₓ and σᵧ are the normal stresses and τₓᵧ is the shear stress. At the reference wavelength λ₀ = 546 nm the two components in fringe orders are

<p class="dic-equation">u = A + t (σₓ − σᵧ) / f<sub>σ</sub></p>

<p class="dic-equation">v = P + 2t τₓᵧ / f<sub>σ</sub></p>

The resulting optical path difference is λ₀ √(u² + v²). With the polarizer at 45° to the strip, the factor sin²(2θ) is u² / (u² + v²). With the polarizer along the strip the numerator becomes v². This is why the middle can still transmit light at 0° with the residual birefringence switched on.

The center profile alone doesn't tell me the sign of *P*. I used the sign that gave the better agreement with the fringes in the two outer windows and assumed the same initial birefringence throughout the strip. This only changes the optical calculation, so the bending stress plot stays the same.

I approximated the colors with three bands centered at 620, 546 and 460 nm, keeping *C* constant. The green view compares the camera's green channel with a calculation at a single wavelength of 546 nm. Both calculations assume a single pass through the strip, as in the photograph.

I fitted the positions of the bands in the green channel. You'll notice that the broad dark band in the simulation is considerably darker than in the picture. With crossed polarizers the brightness also depends on the orientation of the axes, so even the positions of the intensity minima can be a little misleading.

</details>

In the [drawing of the strip at 11.2 N per pin](/media/sanderson-prism/four-point-bending.svg) I've marked the 15 mm circle I allowed for the beam. Across this part of the strip the longitudinal stress varies almost linearly from compression at the top to tension at the bottom. Close to the pins the stress distribution depends quite a bit on how the pins bear on the strip. I wouldn't use this model to estimate the contact pressure.

Due to the [photoelastic effect](https://www.quekett.org/wp-content/uploads/2021/01/Rathi-DIC-plastic-Sanderson-prisms.pdf#page=2), the two polarizations see a slightly different refractive index. The difference varies across the strip, giving me much the same relative tilt between the two wavefronts as I'd get with the quartz wedges, even though the strip is of practically constant thickness.

## Two adjustments

<figure class="dic-photo">
  <a href="/media/sanderson-prism/loading-lever.webp"><img src="/media/sanderson-prism/loading-lever.webp" srcset="/media/sanderson-prism/loading-lever-small.webp 860w, /media/sanderson-prism/loading-lever.webp 1920w" sizes="min(92vw, clamp(47rem, 66vw, 56rem))" width="1920" height="1280" alt="Printed lever, central saddle and the edge of the polycarbonate bar" loading="lazy" decoding="async"></a>
  <figcaption>Fig. 6. The long thin section at the front of the tray acts as a spring. The screw on the left loads it.</figcaption>
</figure>

The first screw bends the printed lever which pushes on a small rocking saddle carrying the two inner pins. As I tighten the screw the fringes generally get closer together and the shear increases.

I would've preferred to use a steel compression spring to apply the load to the saddle, but didn't have a suitable one lying around at the time, so I made do with a printed compliant lever. One disadvantage of this approach is that the plastic is susceptible to stress relaxation, so the shear may gradually decrease even with the adjustment screw left in the same position.

<details class="dic-math">
<summary>The flexure and the load on the saddle</summary>

<figure class="dic-photo portrait">
  <a href="/media/sanderson-prism/hinge.webp"><img src="/media/sanderson-prism/hinge.webp" width="751" height="716" alt="Flexure and anchor held against the stops by an M3 screw." loading="lazy" decoding="async"></a>
  <figcaption>The thin purple section connecting the lever to its anchor acts as a hinge. The M3 screw holds the anchor down and the two stops take the pull from the hinge.</figcaption>
</figure>

<figure class="dic-photo">
  <a href="/media/sanderson-prism/lever-stress.webp"><img src="/media/sanderson-prism/lever-stress.webp" width="1011" height="390" alt="Stress along the tapered lever, with the flexure on the left and the load screw on the right." loading="lazy" decoding="async"></a>
  <figcaption>Calculated stress in the printed lever with 58.4 N on the saddle, or 29.2 N on each inner pin. The color scale shows the larger of the two principal stresses in absolute value, averaged over neighboring elements. The load screw is on the right in this view.</figcaption>
</figure>

I based the lever design on my 10× objective, which has a focal length of about 20 mm. For [a shear of 0.5 µm](#a-few-numbers) I'd need a splitting angle of 25 µrad. I also ran the calculation for 65 µrad, the angle Rathi et al. used for their polycarbonate prism. With my 10× objective that would give me 1.3 µm of shear. Assuming there's no residual birefringence, the two cases work out to 11.2 and 29.2 N per inner pin, or 22.4 and 58.4 N on the saddle.

The estimate of 75 N per pin from Fig. 1 would put about 150 N on the saddle, well beyond either of the loads I modeled for the lever. I wouldn't use that estimate to decide how far to turn the screw.

</details>

<figure id="sanderson-prism" class="dic-video">
  <video controls playsinline muted preload="none" width="1920" height="1080" poster="/media/sanderson-prism/sanderson-prism.webp" aria-label="Adjusting the load on the Sanderson prism between crossed polarizers" aria-describedby="sanderson-prism-caption">
    <source src="/media/sanderson-prism/sanderson-prism-720p.mp4" type="video/mp4" media="(max-width: 760px)">
    <source src="/media/sanderson-prism/sanderson-prism.mp4" type="video/mp4">
  </video>
  <figcaption id="sanderson-prism-caption">Video 1. For a simple polariscope I used my laptop screen as a source of polarized light and placed a second polarizer in front of the bar, crossed with the one in the display. Note how the fringes in the center window get closer together as I tighten the screw.</figcaption>
  <div class="video-links"><span>0:37 · Silent MP4</span> <a href="/media/sanderson-prism/sanderson-prism-720p.mp4" aria-label="Adjusting the load on the Sanderson prism between crossed polarizers, 720p">720p (5.7 MB)</a> <a href="/media/sanderson-prism/sanderson-prism.mp4" aria-label="Adjusting the load on the Sanderson prism between crossed polarizers, 1080p">1080p (14.6 MB)</a></div>
</figure>

I'd like to repeat the test in Video 1 with monochromatic light, starting with the strip unloaded. Where the fringes are evenly spaced and the optical axes stay put, I can [estimate the splitting angle](#a-few-numbers) from the spacing alone. For a more direct measurement I'd do what [Rathi et al. did](https://www.quekett.org/wp-content/uploads/2021/01/Rathi-DIC-plastic-Sanderson-prisms.pdf#page=2) and measure how far the beam moves on a detector a known distance away when I rotate the incident polarization by 90°.

For the bias adjustment I move the entire prism, pins, loading mechanism and all, back and forth across the optical axis with a second screw, much as you would move a conventional DIC slider. Ideally the shear would stay constant as I do this. Given how much the fringe spacing varies across my strip, I'd expect the shear to change somewhat with the position of the tray, although I haven't measured by how much.

<figure class="dic-photo portrait">
  <a href="/media/sanderson-prism/sliding-tray.webp"><img src="/media/sanderson-prism/sliding-tray.webp" srcset="/media/sanderson-prism/sliding-tray-small.webp 645w, /media/sanderson-prism/sliding-tray.webp 1440w" sizes="auto, min(92vw, 540px)" width="1440" height="1920" alt="View down the tube showing the four contact points, printed lever and sliding tray" loading="lazy" decoding="async"></a>
  <figcaption>Fig. 7. The loaded tray installed in the microscope.</figcaption>
</figure>

On some commercial microscopes you need a separate prism for each objective, whereas [other reflected light systems](https://www.microscopyu.com/techniques/dic/reflected-light-dic-microscopy) use a common slider for several objectives. In addition to adjusting the bias by sliding the prism back and forth, I can vary the splitting angle to suit the objective by changing the load on the polycarbonate bar.

I'd expect one or two of these prisms to cover quite a range of objectives, depending on the clear aperture required and the position of the back focal plane. Turning the zoom ring on the tube lens, incidentally, changes the separation of the two spots in the camera image without changing their separation on the sample.

## Mechanical construction

I used an Optem knockoff with an adjustable tube lens and a Mitutoyo M Plan Apo knockoff. I already had the [Basler ace 2 a2A5328-15ucBAS](https://docs.baslerweb.com/a2a5328-15ucbas) USB 3.0 camera lying around, so I didn't buy it specifically for this project. Any C-mount camera is practical here as it makes experimenting with the setup easy.

<figure class="dic-photo portrait">
  <a href="/media/sanderson-prism/objective.webp"><img src="/media/sanderson-prism/objective.webp" srcset="/media/sanderson-prism/objective-small.webp 645w, /media/sanderson-prism/objective.webp 1440w" sizes="auto, min(92vw, 540px)" width="1440" height="1920" alt="Objective screwed into the underside of the printed prism cell" loading="lazy" decoding="async"></a>
  <figcaption>Fig. 8. The objective end of the assembly.</figcaption>
</figure>

The cell screws in between the tube lens and the infinity-corrected objective. Both ends are threaded M26 × 36 TPI (0.706 mm pitch), the same thread Mitutoyo uses on its long working distance Plan Apo objectives. I use a lock ring to set the bar at 45° to the polarizer independently of where the thread bottoms out.

I printed the parts for the prism holder on an Elegoo Centauri Carbon 2 using [Siraya Tech Fibreheart PPA-CF Core](https://siraya.tech/pages/siraya-tech-fibreheart-ppa-cf-core-filament-user-manual). The carbon fibers are in the core of the filament, with an unfilled outer skin. I liked the idea of having as few loose carbon fibers as possible in the vicinity of the optics.

I printed the prism holder with 100% infill at a nozzle temperature of 320 °C. If I remember correctly, I also tried annealing it afterwards at around 90 to 95 °C for a couple of hours.

I'd print `coupon_male` and `coupon_female` from [Printables](https://www.printables.com/model/1963291-sanderson-prism-dic-microscope) first to check the fit on the zoom body and the objective before printing the entire cell in PPA-CF.

The dimensions below are the nominal ones from the CAD model.

| Part | Dimensions |
| --- | --- |
| Polycarbonate strip | 6″ × 1″ × ¼″ (152.4 × 25.4 × 6.35 mm) |
| Four gauge pins | ¼″ diameter, nominal length 11 mm in the drawing |
| Inner and outer pin spacing | 60 and 138 mm center to center, respectively |
| Load screw | M4 × 25 mm, fully threaded |
| Bias screw | M3 × 40 mm, fully threaded, with a captive nut |
| Lever anchor and end cap | One M3 × 12 mm screw each |
| Wedge to tray | Two M3 × 12 mm countersunk screws |
| Tilt of the bar | 4.5° about its short axis |

I had a single ¼″ diameter, 2″ long gauge pin lying around, which I cut into four roughly equal pieces with a hacksaw. Only the cylindrical surfaces bear on the polycarbonate, so the exact length isn't critical as long as the pieces fit the tray and clear the surrounding parts.

The 4.5° wedge under the tray is part of the printed assembly and tilts the flat strip of polycarbonate to get the reflections from both faces out of the field of view.

<details class="dic-math">
<summary>Pin seats and bias adjustment in the CAD model</summary>

<figure class="dic-photo">
  <div class="dic-pair dic-seats">
    <a href="/media/sanderson-prism/outer-pin.webp"><img src="/media/sanderson-prism/outer-pin.webp" width="688" height="536" alt="Section through the fixed outer pin, backed by the rail." loading="lazy" decoding="async"></a>
    <a href="/media/sanderson-prism/inner-pin.webp"><img src="/media/sanderson-prism/inner-pin.webp" width="868" height="536" alt="Section through a moving inner pin and the saddle, with clearance underneath." loading="lazy" decoding="async"></a>
  </div>
  <figcaption>The rail backs up each outer pin. The inner pins sit in the orange saddle, with enough room in the tray for them to move as I tighten the load screw. The small holes under the pins let me push them back out.</figcaption>
</figure>

<figure class="dic-photo">
  <a href="/media/sanderson-prism/underside.webp"><img src="/media/sanderson-prism/underside.webp" width="806" height="471" alt="Underside of the tray, with the wedge, bias screw and pin removal holes." loading="lazy" decoding="async"></a>
  <figcaption>The two countersunk screws hold the wedge to the bottom of the tray. The bias screw engages the nut in the tab on the underside of the wedge and moves the whole tray.</figcaption>
</figure>

</details>

<figure class="dic-photo">
  <a href="/media/sanderson-prism/first-test.webp"><img src="/media/sanderson-prism/first-test.webp" srcset="/media/sanderson-prism/first-test-small.webp 860w, /media/sanderson-prism/first-test.webp 1920w" sizes="min(92vw, clamp(47rem, 66vw, 56rem))" width="1920" height="1440" alt="Microscope objective facing the valve cross section propped against a roll of blue masking tape" loading="lazy" decoding="async"></a>
  <figcaption>Fig. 9. Early test with the microscope lying on its side. The valve cross section is propped up against a roll of masking tape in front of the objective.</figcaption>
</figure>

<figure id="valve-cross-section" class="dic-video">
  <video controls playsinline muted preload="none" width="1920" height="1080" poster="/media/sanderson-prism/valve-cross-section.webp" aria-label="Valve cross section under the objective and live image from the Basler camera" aria-describedby="valve-cross-section-caption">
    <source src="/media/sanderson-prism/valve-cross-section-720p.mp4" type="video/mp4" media="(max-width: 760px)">
    <source src="/media/sanderson-prism/valve-cross-section.mp4" type="video/mp4">
  </video>
  <figcaption id="valve-cross-section-caption">Video 2. The green spot on the valve cross section is the illumination from the LED. I then pan over to the laptop showing the live image from the Basler camera.</figcaption>
  <div class="video-links"><span>0:09 · Silent MP4</span> <a href="/media/sanderson-prism/valve-cross-section-720p.mp4" aria-label="Valve cross section under the objective and live image from the Basler camera, 720p">720p (1.3 MB)</a> <a href="/media/sanderson-prism/valve-cross-section.mp4" aria-label="Valve cross section under the objective and live image from the Basler camera, 1080p">1080p (3.4 MB)</a></div>
</figure>

The stand was a quick and dirty print to hold the whole thing over a small XYZ stage. I ended up using white Rapid PLA, although ABS-GF works as well. For the base I used a 300 × 450 mm Thorlabs optical breadboard with M6 tapped holes.

<figure class="dic-photo portrait">
  <a href="/media/sanderson-prism/stand.webp"><img src="/media/sanderson-prism/stand.webp" srcset="/media/sanderson-prism/stand-small.webp 573w, /media/sanderson-prism/stand.webp 1280w" sizes="auto, min(92vw, 540px)" width="1280" height="1920" alt="Microscope mounted on the optical breadboard with a coin on the XYZ stage" loading="lazy" decoding="async"></a>
  <figcaption>Fig. 10. The assembled microscope. The cable on the left goes to the LED illuminator.</figcaption>
</figure>

For the initial alignment I'd leave the tray out, focus on a reasonably flat reflecting surface and rotate the analyzer for minimum intensity. I'd then insert the tray, orient the bar at 45° to the polarizer and adjust the load. If you look at the bar between crossed polarizers while adjusting the two screws, the load screw changes the fringe spacing and the bias screw moves the fringes across the window.

## Some test images

<figure class="dic-photo">
  <a href="/media/sanderson-prism/fine-lines.webp"><img src="/media/sanderson-prism/fine-lines.webp" srcset="/media/sanderson-prism/fine-lines-small.webp 860w, /media/sanderson-prism/fine-lines.webp 2450w" sizes="min(92vw, clamp(47rem, 66vw, 56rem))" width="2450" height="2119" alt="Fine lines and a diagonal feature crossing the field of view" loading="lazy" decoding="async"></a>
  <figcaption>Fig. 11. Image from the Basler camera. Note the fine, almost vertical lines and the wider bands running across them.</figcaption>
</figure>

<figure class="dic-photo">
  <a href="/media/sanderson-prism/boundary.webp"><img src="/media/sanderson-prism/boundary.webp" srcset="/media/sanderson-prism/boundary-small.webp 860w, /media/sanderson-prism/boundary.webp 2450w" sizes="min(92vw, clamp(47rem, 66vw, 56rem))" width="2450" height="2119" alt="A second camera capture with a jagged boundary cutting across closely spaced lines" loading="lazy" decoding="async"></a>
  <figcaption>Fig. 12. Another field of view. Note the change in contrast along the irregular boundary.</figcaption>
</figure>

Of the 5×, 10× and 20× objectives I tried, I liked the 20× best, as I could see quite a bit more detail on the samples I was looking at. This is probably fairly sample dependent and to some extent a matter of personal preference. I still have to try the 50×.

There is a fairly obvious variation in background color across the field. I'd be more concerned about that if I were trying to make quantitative measurements.

To see the effect of the bias adjustment I'd leave the sample, focus and camera exposure alone and run the bias screw through extinction. That way you can watch the bright and dark edges of the same feature swap places.

## What did the prism cost?

For comparison, I found the same Olympus U-DICR reflected light DIC slider listed for [$2,500 at Microscope Marketplace](https://microscopemarketplace.com/products/olympus-microscope-u-dicr-dic-nomarski-prism-for-reflected-light) and [$3,300 at Spach Optics](https://www.spachoptics.com/products/olympus-u-dicr-dic-nomarski-prism-slider).

If I remember correctly, I paid somewhere around $10 to $15 for the entire sheet of polycarbonate on Amazon, which works out to less than a dollar for the strip I used.

<figure class="dic-photo portrait">
  <a href="/media/sanderson-prism/polycarbonate.webp"><img src="/media/sanderson-prism/polycarbonate.webp" srcset="/media/sanderson-prism/polycarbonate-small.webp 645w, /media/sanderson-prism/polycarbonate.webp 1440w" sizes="auto, min(92vw, 540px)" width="1440" height="1920" alt="Polycarbonate sheet with its protective film and a strip cut off the edge" loading="lazy" decoding="async"></a>
  <figcaption>Fig. 13. The raw material for the prism.</figcaption>
</figure>

| Part | Approximate cost |
| --- | ---: |
| 6″ × 1″ strip of ¼″ polycarbonate | Less than $1 |
| 130 to 150 g of PPA-CF for the printed parts | $6 to $10 |
| One ¼″ × 2″ pin, cut into four pieces | On hand, about $3 for a substitute |
| Polarizing film for the polarizer and analyzer | Two small pieces from a $10 to $15 pack of three sheets |
| M3 and M4 hardware | A few screws and nuts |

I used a gauge pin because I had one lying around, although there's no particular reason for it to be calibrated. A ¼″ × 2″ stainless steel dowel pin such as [McMaster-Carr 98380A548](https://www.mcmaster.com/products/dowel-pins/military-specification~ms16555-652/) would do as well. At $15.72 for five, that works out to $3.14 per prism.

Counting only the polycarbonate and filament I used and allowing $3.14 for the pin, I get roughly $10 to $14 per prism assembly, plus the polarizing film and a few screws and nuts.

I already had or borrowed most of the more expensive parts of the microscope, including the camera, so the prices above only cover the parts I used to add DIC. I wanted to see how cheaply I could get a decent DIC image using parts somebody else could make fairly easily.

In the meantime I managed to snag the body of a Zeta-20 optical profiler on eBay. It's currently in storage, but at some point I'd like to transplant the optics onto it as it should be quite a bit more stable than the printed stand.

<details class="dic-math" id="a-few-numbers">
<summary>A few numbers <span>Scratch contrast and prism shear</span></summary>

### How bright are the two edges of the scratch?

Assume the same material on both sides of a step, normal incidence in air and a single wavelength λ. If the two spots differ in height by Δh, the round trip adds 2Δh to one path relative to the other. One wavelength corresponds to 2π radians, so the phase difference is

<p class="dic-equation">Δφ = 4π Δh / λ</p>

For equal beam amplitudes and crossed polarizers the intensity at the camera, as a fraction of its maximum value, is approximately

<p class="dic-equation">I / Iₘₐₓ = sin²[(Δφ + β) / 2]</p>

Here β is the total bias phase after the return trip. I've neglected stray light and diffraction. [Chan, Du and Chen, Eqs. 1 to 3](https://engineering.purdue.edu/QuantumOptics/publications/2023/mst_34_2_025202.pdf#page=2) use half this bias angle inside the sine.

For the 20 nm step at 550 nm, Δφ is ±0.457 radians depending on which edge I'm looking at. At zero bias both edges give about 5% of maximum intensity. With 90° of bias the flat surface gives 50%, one edge gives 28% and the other 72%.

This assumes the two spots fall entirely on opposite sides of the step. At a shear of 0.5 µm with my 10×/0.28 objective there's quite a bit of overlap due to diffraction, even with the sample in focus. Using the [Gaussian approximation in Eqs. 4 and 5 of the same paper](https://engineering.purdue.edu/QuantumOptics/publications/2023/mst_34_2_025202.pdf#page=3) for an isolated step, I get about 38% and 62% instead.

### How far apart are the spots?

The [stress-optic law](https://wp.optics.arizona.edu/optomech/wp-content/uploads/sites/53/2016/08/13-stress-strain-1.pdf#page=20) gives the optical path difference Γ between the two polarizations for one pass through a bar of thickness *t*. Here I'm assuming the stress is constant along the light path.

<p class="dic-equation">Γ = C t (σ₁ − σ₂)</p>

*C* is the stress-optic coefficient and σ₁ and σ₂ are the principal stresses. What I need for the splitting angle is the rate at which Γ changes across the bar.

If the axes stay fixed and the optical path difference varies linearly across the beam, two successive dark fringes in monochromatic light differ by one wavelength in a single pass. For a fringe spacing *p*, the [small angle between the wavefronts](https://physics.byu.edu/docs/publication/461#page=2) is then α ≈ λ / p in air. An objective of focal length *f* turns that angle into a [separation at the sample](https://engineering.purdue.edu/QuantumOptics/publications/2023/mst_34_2_025202.pdf#page=2) of

<p class="dic-equation">s ≈ f α ≈ f λ / p</p>

My 10×/0.28 objective is marked for a 200 mm tube lens, so *f* is about 200 mm / 10 = 20 mm. For a shear of 0.5 µm I'd need a splitting angle of 25 µrad, corresponding to a fringe spacing of 22 mm at 550 nm, or almost the full width of the strip.

In the [fit to Fig. 1](#fringe-estimate) the slope of the fringe order goes through zero and changes sign within the 15 mm circle I allowed for the beam. The axes also rotate, so I wouldn't assign a single splitting angle to the whole aperture from that picture. I don't know the actual shear in the micrographs above.

</details>

## Additional pictures

<div class="dic-gallery">

<figure class="dic-photo portrait">
  <a href="/media/sanderson-prism/unloaded-strip.webp"><img src="/media/sanderson-prism/unloaded-strip.webp" srcset="/media/sanderson-prism/unloaded-strip-small.webp 645w, /media/sanderson-prism/unloaded-strip.webp 1440w" sizes="auto, (max-width: 620px) 92vw, (max-width: 1254px) min(46vw, 26rem), 18rem" width="1440" height="1920" alt="Colors along the cut edge of the unloaded polycarbonate strip between crossed polarizers" loading="lazy" decoding="async"></a>
  <figcaption>A. The bare polycarbonate strip just after cutting. I used the screen of my ThinkPad X1 Carbon and a second polarizer as a simple polariscope, with the strip between the two. There was no load on the strip at this point, so the colors along the edge are due to residual stress from cutting it.</figcaption>
</figure>

<figure class="dic-photo portrait">
  <a href="/media/sanderson-prism/illuminator.webp"><img src="/media/sanderson-prism/illuminator.webp" srcset="/media/sanderson-prism/illuminator-small.webp 645w, /media/sanderson-prism/illuminator.webp 1440w" sizes="auto, (max-width: 620px) 92vw, (max-width: 1254px) min(46vw, 26rem), 18rem" width="1440" height="1920" alt="The tray and zoom body viewed from the illumination side." loading="lazy" decoding="async"></a>
  <figcaption>B. The tray and zoom body viewed from the illumination side.</figcaption>
</figure>

<figure class="dic-photo portrait">
  <a href="/media/sanderson-prism/assembly.webp"><img src="/media/sanderson-prism/assembly.webp" srcset="/media/sanderson-prism/assembly-small.webp 645w, /media/sanderson-prism/assembly.webp 1440w" sizes="auto, (max-width: 620px) 92vw, (max-width: 1254px) min(46vw, 26rem), 18rem" width="1440" height="1920" alt="The complete assembly from the camera to the objective." loading="lazy" decoding="async"></a>
  <figcaption>C. The complete assembly from the camera to the objective.</figcaption>
</figure>

<figure class="dic-photo portrait">
  <a href="/media/sanderson-prism/inner-pins.webp"><img src="/media/sanderson-prism/inner-pins.webp" srcset="/media/sanderson-prism/inner-pins-small.webp 645w, /media/sanderson-prism/inner-pins.webp 1440w" sizes="auto, (max-width: 620px) 92vw, (max-width: 1254px) min(46vw, 26rem), 18rem" width="1440" height="1920" alt="Another view of the cell and the two inner pins." loading="lazy" decoding="async"></a>
  <figcaption>D. Another view of the cell and the two inner pins.</figcaption>
</figure>

<figure class="dic-photo">
  <a href="/media/sanderson-prism/valve.webp"><img src="/media/sanderson-prism/valve.webp" srcset="/media/sanderson-prism/valve-small.webp 860w, /media/sanderson-prism/valve.webp 1920w" sizes="auto, (max-width: 620px) 92vw, (max-width: 1254px) min(46vw, 26rem), 18rem" width="1920" height="1440" alt="Close-up of the objective and metal sample during one of the first tests." loading="lazy" decoding="async"></a>
  <figcaption>E. Close-up of the objective and metal sample during one of the first tests.</figcaption>
</figure>

<figure class="dic-photo">
  <a href="/media/sanderson-prism/illumination.webp"><img src="/media/sanderson-prism/illumination.webp" srcset="/media/sanderson-prism/illumination-small.webp 860w, /media/sanderson-prism/illumination.webp 1920w" sizes="auto, (max-width: 620px) 92vw, (max-width: 1254px) min(46vw, 26rem), 18rem" width="1920" height="1440" alt="Illuminated area on the surface of the sample." loading="lazy" decoding="async"></a>
  <figcaption>F. Illuminated area on the surface of the sample.</figcaption>
</figure>

<figure class="dic-photo">
  <a href="/media/sanderson-prism/live-image.webp"><img src="/media/sanderson-prism/live-image.webp" srcset="/media/sanderson-prism/live-image-small.webp 860w, /media/sanderson-prism/live-image.webp 1920w" sizes="auto, (max-width: 620px) 92vw, (max-width: 1254px) min(46vw, 26rem), 18rem" width="1920" height="1114" alt="A photograph of the live camera view during a test." loading="lazy" decoding="async"></a>
  <figcaption>G. A photograph of the live camera view during a test.</figcaption>
</figure>

<figure class="dic-photo">
  <a href="/media/sanderson-prism/live-lines.webp"><img src="/media/sanderson-prism/live-lines.webp" srcset="/media/sanderson-prism/live-lines-small.webp 860w, /media/sanderson-prism/live-lines.webp 1920w" sizes="auto, (max-width: 620px) 92vw, (max-width: 1254px) min(46vw, 26rem), 18rem" width="1920" height="1168" alt="A second live view showing the fine parallel lines." loading="lazy" decoding="async"></a>
  <figcaption>H. A second live view showing the fine parallel lines.</figcaption>
</figure>

<figure class="dic-photo">
  <a href="/media/sanderson-prism/overview.webp"><img src="/media/sanderson-prism/overview.webp" srcset="/media/sanderson-prism/overview-small.webp 860w, /media/sanderson-prism/overview.webp 1920w" sizes="auto, (max-width: 620px) 92vw, (max-width: 1254px) min(46vw, 26rem), 18rem" width="1920" height="1440" alt="Breadboard, camera and laptop as seen from above." loading="lazy" decoding="async"></a>
  <figcaption>I. Breadboard, camera and laptop as seen from above.</figcaption>
</figure>

<figure class="dic-photo">
  <a href="/media/sanderson-prism/striped-sample.webp"><img src="/media/sanderson-prism/striped-sample.webp" srcset="/media/sanderson-prism/striped-sample-small.webp 860w, /media/sanderson-prism/striped-sample.webp 2450w" sizes="auto, (max-width: 620px) 92vw, (max-width: 1254px) min(46vw, 26rem), 18rem" width="2450" height="2119" alt="Another camera capture, shown uncropped." loading="lazy" decoding="async"></a>
  <figcaption>J. Another camera capture, shown uncropped.</figcaption>
</figure>

</div>
</div>
