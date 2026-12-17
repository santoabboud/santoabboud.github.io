---
title: "Sanderson Prism DIC Microscope"
description: "I used a strip of polycarbonate bent between four pins to add differential interference contrast to a reflected light microscope."
category: microscopy
date: 2026-12-17
cover: ./cover.webp
coverAlt: "Colored fringes in the polycarbonate prism between crossed polarizers"
---

<div class="dic-article">

I wanted to look at thin films and small surface defects in reflected light. A shallow scratch in a polished piece of metal can be several times wider than the resolution limit of the microscope and still be quite difficult to see. The bottom of the scratch may reflect just as much light as the rest of the surface.

Light reflected off the bottom of the scratch has a slightly longer way to go. [Differential interference contrast (DIC) microscopy](https://www.microscopyu.com/techniques/dic/reflected-light-dic-microscopy) makes use of this difference in optical path length to make the edges of the scratch visible.

I already had a camera, an adjustable tube lens and an objective, so the main component I was missing was the DIC prism. For reference, I found an [Olympus U-DICR](https://microscopemarketplace.com/products/olympus-microscope-u-dicr-dic-nomarski-prism-for-reflected-light) listed for $2,500, which is the price for just a singular prism.

In 2005, [S. R. Sanderson](https://doi.org/10.1063/1.2132271) showed that a transparent bar under bending stress could split light into two orthogonally polarized beams, much like a Wollaston prism. In 2020, [Rathi et al.](https://opg.optica.org/ao/abstract.cfm?uri=ao-59-11-3404) used two bent strips of polycarbonate in a transmitted light DIC microscope.

Since the light in my setup passes through the prism twice, I could get away with just one. I cut a 6″ × 1″ strip off a sheet of ¼″ polycarbonate and bent it between four pins in a 3D printed holder. The strip cost less than a dollar and I didn't have to grind or polish either face. Turning a screw changes the bend in the strip and with it the splitting angle. This allowed me to use the same prism with my 5×, 10× and 20× objectives.

<figure class="dic-photo">
  <a href="/media/sanderson-prism/fringes.webp"><img src="/media/sanderson-prism/fringes.webp" srcset="/media/sanderson-prism/fringes-small.webp 860w, /media/sanderson-prism/fringes.webp 1920w" sizes="min(92vw, 1104px)" width="1920" height="1086" alt="Loaded polycarbonate bar with straight colored fringes in the central window and curved fringes near the supports" fetchpriority="high"></a>
  <figcaption>Fig. 1. The Sanderson prism between crossed polarizers. The microscope looks through the center of the strip, where the fringes are nearly straight and evenly spaced.</figcaption>
</figure>

## How does DIC work?

Say the scratch is 20 nm deep. At normal incidence in air the light travels an extra 20 nm on the way down and another 20 nm on the way back. For green light at 550 nm, those [40 nm of extra travel](https://engineering.purdue.edu/QuantumOptics/publications/2023/mst_34_2_025202.pdf#page=2) already amount to a phase difference of about 26°.

The microscope compares the phase of the light coming from two closely spaced points on the sample. In transmitted light you can use it to look at [live cells](https://www.quekett.org/wp-content/uploads/2021/01/Rathi-DIC-plastic-Sanderson-prisms.pdf) without having to stain them. In [reflected light](https://www.microscopyu.com/techniques/dic/reflected-light-dic-microscopy) it's useful for inspecting polished surfaces, coatings and semiconductor devices.

If both points are at the bottom of the scratch, the extra 40 nm are common to both beams and make no contribution to the phase difference. The 26° calculated above apply when one point is at the bottom of the scratch and the other is on the surrounding surface. At the opposite edge the sign of the phase difference is reversed.

The resulting image looks remarkably like a surface illuminated from one side. If you rotate the sample by 90°, a scratch that was quite prominent can practically disappear, since the two points now lie along the scratch and are at more or less the same height.

## The optical setup

<figure class="dic-photo">
  <a href="/media/sanderson-prism/microscope.webp"><img src="/media/sanderson-prism/microscope.webp" srcset="/media/sanderson-prism/microscope-small.webp 860w, /media/sanderson-prism/microscope.webp 1920w" sizes="min(92vw, 1104px)" width="1920" height="1440" alt="The assembled microscope on the breadboard with the camera image on a laptop" loading="lazy" decoding="async"></a>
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
  <a href="/media/sanderson-prism/sheet-stress.webp"><img src="/media/sanderson-prism/sheet-stress.webp" srcset="/media/sanderson-prism/sheet-stress-small.webp 860w, /media/sanderson-prism/sheet-stress.webp 1920w" sizes="min(92vw, 1104px)" width="1920" height="1440" alt="A strip of polycarbonate held in front of a polarized display" loading="lazy" decoding="async"></a>
  <figcaption>Fig. 3. A quick check of the polycarbonate before mounting it. An LCD makes for a convenient source of polarized light.</figcaption>
</figure>

If you've ever looked at a piece of injection molded plastic in front of an LCD through a pair of polarized sunglasses, you've probably seen the colored patterns due to stresses frozen into the plastic. For this application I'd much prefer as little of that as possible to start with, as I'd like to introduce the stress myself and have some control over it.

<figure class="dic-photo">
  <a href="/media/sanderson-prism/bar-and-pins.webp"><img src="/media/sanderson-prism/bar-and-pins.webp" srcset="/media/sanderson-prism/bar-and-pins-small.webp 860w, /media/sanderson-prism/bar-and-pins.webp 1920w" sizes="min(92vw, 1104px)" width="1920" height="1148" alt="Four gauge pins and a polycarbonate bar in the printed tray" loading="lazy" decoding="async"></a>
  <figcaption>Fig. 4. Trial fit of the bar and pins. The pins are still full length here.</figcaption>
</figure>

<figure class="dic-photo">
  <a href="/media/sanderson-prism/four-point-bending.svg"><img src="/media/sanderson-prism/four-point-bending.svg" width="1000" height="510" alt="Pin positions and bending directions viewed along the optical axis" loading="lazy" decoding="async"></a>
  <figcaption>Fig. 5. The four pins bear on the narrow edges of the bar. The center of the optical path is indicated in violet.</figcaption>
</figure>

The four pins bend the strip edgewise, in the plane of Fig. 5, with the light passing through the ¼″ thickness of the strip. If I bent it the way you'd normally bend a ruler, the light would pass through material in tension and then material in compression, so the two contributions would cancel to first order.

With the load shared equally between the inner pins, the [bending moment is constant](https://www.purdue.edu/freeform/statics/wp-content/uploads/sites/13/2019/12/Lec37-class.pdf#page=9) between the two inner pins. In this section the longitudinal stress varies approximately linearly across the width of the strip, from compression on one edge through zero at the neutral axis to tension on the other edge.

Due to the [photoelastic effect](https://www.quekett.org/wp-content/uploads/2021/01/Rathi-DIC-plastic-Sanderson-prisms.pdf#page=2), the refractive index varies across the width of the strip. Going from one edge to the other, it increases for one polarization and decreases for the other. This gives me much the same relative tilt between the two wavefronts as I'd get with the quartz wedges, even though the strip is of practically constant thickness.

In Fig. 1 you can see how the fringes curve towards the ends of the strip. I only use the section between the inner pins, where the fringes are fairly straight and evenly spaced.

## Two adjustments

<figure class="dic-photo">
  <a href="/media/sanderson-prism/loading-lever.webp"><img src="/media/sanderson-prism/loading-lever.webp" srcset="/media/sanderson-prism/loading-lever-small.webp 860w, /media/sanderson-prism/loading-lever.webp 1920w" sizes="min(92vw, 1104px)" width="1920" height="1280" alt="Printed lever, central saddle and the edge of the polycarbonate bar" loading="lazy" decoding="async"></a>
  <figcaption>Fig. 6. The long thin section at the front of the tray acts as a spring. The screw on the left loads it.</figcaption>
</figure>

The first screw bends the printed lever which pushes on a small rocking saddle carrying the two inner pins. Increasing the load decreases the fringe spacing and increases the shear.

<figure id="sanderson-prism" class="dic-video">
  <video controls playsinline muted preload="none" width="1920" height="1080" poster="/media/sanderson-prism/sanderson-prism.webp" aria-label="Adjusting the load on the Sanderson prism between crossed polarizers" aria-describedby="sanderson-prism-caption">
    <source src="/media/sanderson-prism/sanderson-prism-720p.mp4" type="video/mp4" media="(max-width: 760px)">
    <source src="/media/sanderson-prism/sanderson-prism.mp4" type="video/mp4">
  </video>
  <figcaption id="sanderson-prism-caption">Video 1. For a simple polariscope I used my laptop screen as a source of polarized light and placed a second polarizer in front of the bar, crossed with the one in the display. Note how the fringes in the center window get closer together as I tighten the screw.</figcaption>
  <div class="video-links"><span>0:37 · Silent MP4</span> <a href="/media/sanderson-prism/sanderson-prism-720p.mp4" aria-label="Adjusting the load on the Sanderson prism between crossed polarizers, 720p">720p (5.7 MB)</a> <a href="/media/sanderson-prism/sanderson-prism.mp4" aria-label="Adjusting the load on the Sanderson prism between crossed polarizers, 1080p">1080p (14.6 MB)</a></div>
</figure>

You can get a rough idea of the splitting angle from the spacing of the dark fringes. For this I'd use monochromatic light and look through the bar once, between crossed polarizers. Counting colors in the white light photograph in Fig. 1 would be rather optimistic.

For the bias adjustment I move the entire prism, pins, loading mechanism and all, back and forth across the optical axis with a second screw, much as you would move a conventional DIC slider. As long as the beam passes through the central portion of the bar, the fringes move across the beam without appreciably changing their spacing. I'd set the shear first, since bending the bar can also change the bias.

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

The cell screws into the zoom body in place of the objective and the objective screws into the bottom of the cell. Both threads are M26 × 36 TPI, an odd combination of a 26 mm diameter and 36 threads per inch. A lock ring allows me to orient the bar at 45° to the polarizer without having to rely on where the thread happens to bottom out.

I printed the parts for the prism holder on an Elegoo Centauri Carbon 2 using [Siraya Tech Fibreheart PPA-CF Core](https://siraya.tech/pages/siraya-tech-fibreheart-ppa-cf-core-filament-user-manual). The carbon fibers are in the core of the filament, with an unfilled outer skin. I liked the idea of having as few loose carbon fibers as possible in the vicinity of the optics.

I printed the prism holder with 100% infill at a nozzle temperature of 320 °C. If I remember correctly, I also tried annealing it afterwards at around 90 to 95 °C for a couple of hours.

For anyone wanting to make one, these are the nominal dimensions from the CAD files.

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

<figure class="dic-photo">
  <a href="/media/sanderson-prism/first-test.webp"><img src="/media/sanderson-prism/first-test.webp" srcset="/media/sanderson-prism/first-test-small.webp 860w, /media/sanderson-prism/first-test.webp 1920w" sizes="min(92vw, 1104px)" width="1920" height="1440" alt="Microscope objective facing the valve cross section propped against a roll of blue masking tape" loading="lazy" decoding="async"></a>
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
  <a href="/media/sanderson-prism/fine-lines.webp"><img src="/media/sanderson-prism/fine-lines.webp" srcset="/media/sanderson-prism/fine-lines-small.webp 860w, /media/sanderson-prism/fine-lines.webp 2450w" sizes="min(92vw, 1104px)" width="2450" height="2119" alt="Fine lines and a diagonal feature crossing the field of view" loading="lazy" decoding="async"></a>
  <figcaption>Fig. 11. Image from the Basler camera. Note the fine, almost vertical lines and the wider bands running across them.</figcaption>
</figure>

<figure class="dic-photo">
  <a href="/media/sanderson-prism/boundary.webp"><img src="/media/sanderson-prism/boundary.webp" srcset="/media/sanderson-prism/boundary-small.webp 860w, /media/sanderson-prism/boundary.webp 2450w" sizes="min(92vw, 1104px)" width="2450" height="2119" alt="A second camera capture with a jagged boundary cutting across closely spaced lines" loading="lazy" decoding="async"></a>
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

For the 20 nm step at 550 nm, Δφ is ±0.457 radians depending on which edge I'm looking at. At zero bias both edges give about 5% of maximum intensity. With 90° of bias the flat surface gives 50%, one edge gives 28% and the other 72%. In practice the two spots overlap, so even with everything in focus the image of the step will be blurred to some extent.

### How far apart are the spots?

The [stress-optic law](https://wp.optics.arizona.edu/optomech/wp-content/uploads/sites/53/2016/08/13-stress-strain-1.pdf#page=20) gives the optical path difference Γ between the two polarizations for one pass through a bar of thickness *t*. Here I'm assuming the stress is constant along the light path.

<p class="dic-equation">Γ = C t (σ₁ − σ₂)</p>

*C* is the stress-optic coefficient and σ₁ and σ₂ are the principal stresses. What I need for the splitting angle is the rate at which Γ changes across the bar. Fortunately I can get that from the fringes without knowing *C* or the force on the pins.

Going from one dark fringe to the next in a single pass changes Γ by one wavelength. If the centers of the fringes are a distance *p* apart, the [small angle between the wavefronts](https://physics.byu.edu/docs/publication/461#page=2) is α ≈ λ / p in air. An objective of focal length *f* turns that angle into a [separation at the sample](https://engineering.purdue.edu/QuantumOptics/publications/2023/mst_34_2_025202.pdf#page=2) of

<p class="dic-equation">s ≈ f α ≈ f λ / p</p>

My 10×/0.28 objective is marked for a 200 mm tube lens, so *f* is about 200 mm / 10 = 20 mm. For a shear of 0.5 µm I'd need a splitting angle of 25 µrad, corresponding to a fringe spacing of 22 mm at 550 nm, or almost the full width of the strip. I've used 0.5 µm as an example here, as the actual shear in the pictures above is unknown.

</details>

## Additional pictures

<div class="dic-gallery">

<figure class="dic-photo portrait">
  <a href="/media/sanderson-prism/unloaded-strip.webp"><img src="/media/sanderson-prism/unloaded-strip.webp" srcset="/media/sanderson-prism/unloaded-strip-small.webp 645w, /media/sanderson-prism/unloaded-strip.webp 1440w" sizes="auto, (max-width: 620px) 92vw, (max-width: 920px) 46vw, min(31vw, 360px)" width="1440" height="1920" alt="Colors along the cut edge of the unloaded polycarbonate strip between crossed polarizers" loading="lazy" decoding="async"></a>
  <figcaption>A. The bare polycarbonate strip just after cutting. I used the screen of my ThinkPad X1 Carbon and a second polarizer as a simple polariscope, with the strip between the two. There was no load on the strip at this point, so the colors along the edge are due to residual stress from cutting it.</figcaption>
</figure>

<figure class="dic-photo portrait">
  <a href="/media/sanderson-prism/illuminator.webp"><img src="/media/sanderson-prism/illuminator.webp" srcset="/media/sanderson-prism/illuminator-small.webp 645w, /media/sanderson-prism/illuminator.webp 1440w" sizes="auto, (max-width: 620px) 92vw, (max-width: 920px) 46vw, min(31vw, 360px)" width="1440" height="1920" alt="The tray and zoom body viewed from the illumination side." loading="lazy" decoding="async"></a>
  <figcaption>B. The tray and zoom body viewed from the illumination side.</figcaption>
</figure>

<figure class="dic-photo portrait">
  <a href="/media/sanderson-prism/assembly.webp"><img src="/media/sanderson-prism/assembly.webp" srcset="/media/sanderson-prism/assembly-small.webp 645w, /media/sanderson-prism/assembly.webp 1440w" sizes="auto, (max-width: 620px) 92vw, (max-width: 920px) 46vw, min(31vw, 360px)" width="1440" height="1920" alt="The complete assembly from the camera to the objective." loading="lazy" decoding="async"></a>
  <figcaption>C. The complete assembly from the camera to the objective.</figcaption>
</figure>

<figure class="dic-photo portrait">
  <a href="/media/sanderson-prism/inner-pins.webp"><img src="/media/sanderson-prism/inner-pins.webp" srcset="/media/sanderson-prism/inner-pins-small.webp 645w, /media/sanderson-prism/inner-pins.webp 1440w" sizes="auto, (max-width: 620px) 92vw, (max-width: 920px) 46vw, min(31vw, 360px)" width="1440" height="1920" alt="Another view of the cell and the two inner pins." loading="lazy" decoding="async"></a>
  <figcaption>D. Another view of the cell and the two inner pins.</figcaption>
</figure>

<figure class="dic-photo">
  <a href="/media/sanderson-prism/valve.webp"><img src="/media/sanderson-prism/valve.webp" srcset="/media/sanderson-prism/valve-small.webp 860w, /media/sanderson-prism/valve.webp 1920w" sizes="auto, (max-width: 620px) 92vw, (max-width: 920px) 46vw, min(31vw, 360px)" width="1920" height="1440" alt="Close-up of the objective and metal sample during one of the first tests." loading="lazy" decoding="async"></a>
  <figcaption>E. Close-up of the objective and metal sample during one of the first tests.</figcaption>
</figure>

<figure class="dic-photo">
  <a href="/media/sanderson-prism/illumination.webp"><img src="/media/sanderson-prism/illumination.webp" srcset="/media/sanderson-prism/illumination-small.webp 860w, /media/sanderson-prism/illumination.webp 1920w" sizes="auto, (max-width: 620px) 92vw, (max-width: 920px) 46vw, min(31vw, 360px)" width="1920" height="1440" alt="Illuminated area on the surface of the sample." loading="lazy" decoding="async"></a>
  <figcaption>F. Illuminated area on the surface of the sample.</figcaption>
</figure>

<figure class="dic-photo">
  <a href="/media/sanderson-prism/live-image.webp"><img src="/media/sanderson-prism/live-image.webp" srcset="/media/sanderson-prism/live-image-small.webp 860w, /media/sanderson-prism/live-image.webp 1920w" sizes="auto, (max-width: 620px) 92vw, (max-width: 920px) 46vw, min(31vw, 360px)" width="1920" height="1114" alt="A photograph of the live camera view during a test." loading="lazy" decoding="async"></a>
  <figcaption>G. A photograph of the live camera view during a test.</figcaption>
</figure>

<figure class="dic-photo">
  <a href="/media/sanderson-prism/live-lines.webp"><img src="/media/sanderson-prism/live-lines.webp" srcset="/media/sanderson-prism/live-lines-small.webp 860w, /media/sanderson-prism/live-lines.webp 1920w" sizes="auto, (max-width: 620px) 92vw, (max-width: 920px) 46vw, min(31vw, 360px)" width="1920" height="1168" alt="A second live view showing the fine parallel lines." loading="lazy" decoding="async"></a>
  <figcaption>H. A second live view showing the fine parallel lines.</figcaption>
</figure>

<figure class="dic-photo">
  <a href="/media/sanderson-prism/overview.webp"><img src="/media/sanderson-prism/overview.webp" srcset="/media/sanderson-prism/overview-small.webp 860w, /media/sanderson-prism/overview.webp 1920w" sizes="auto, (max-width: 620px) 92vw, (max-width: 920px) 46vw, min(31vw, 360px)" width="1920" height="1440" alt="Breadboard, camera and laptop as seen from above." loading="lazy" decoding="async"></a>
  <figcaption>I. Breadboard, camera and laptop as seen from above.</figcaption>
</figure>

<figure class="dic-photo">
  <a href="/media/sanderson-prism/striped-sample.webp"><img src="/media/sanderson-prism/striped-sample.webp" srcset="/media/sanderson-prism/striped-sample-small.webp 860w, /media/sanderson-prism/striped-sample.webp 2450w" sizes="auto, (max-width: 620px) 92vw, (max-width: 920px) 46vw, min(31vw, 360px)" width="2450" height="2119" alt="Another camera capture, shown uncropped." loading="lazy" decoding="async"></a>
  <figcaption>J. Another camera capture, shown uncropped.</figcaption>
</figure>

</div>
</div>
