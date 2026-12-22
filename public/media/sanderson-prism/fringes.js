// Figure 5. The precomputed, linear plane-stress solution is symmetric about midspan.
// strip.bin: left half, top row first, 0.2 mm Q4 elements at 63 N per inner pin.
// Each element holds (sigma_x, sigma_y, tau_xy) as signed little-endian kPa.
(() => {
  const fig = document.getElementById('figure-5');
  const get = id => fig.querySelector('#strip-' + id);
  const force = get('force'), green = get('green'), view = get('view'), residual = get('residual');
  const width = 25.4, thickness = 6.35, arm = (138 - 60) / 2; // mm
  const wavelength = 546, fringeValue = 7; // nm, MPa mm per fringe
  // Uniform residual components in orders at 546 nm, fitted to Fig. 1 with y down.
  // The center only gives |P|. The sign here follows the two side windows.
  const A = 1.04649, P = 0.95375;
  const fieldURL = new URL('strip.bin', document.currentScript.src);
  const presets = fig.querySelectorAll('button[data-load]');
  const frame = get('field'), windowView = get('model');
  const map = frame.getContext('2d'), model = windowView.getContext('2d');

  // White-light approximation. Each band is Gaussian in wavenumber.
  // The fourth entry is monochromatic and is used only in the green view.
  function spectrum() {
    const bands = [[620, 25], [wavelength, 35], [460, 20], [wavelength, 0]];
    return bands.map(([lambda, fwhm]) => Float32Array.from({ length: 20001 }, (_, nm) => {
      const phase = 2 * Math.PI * nm / lambda;
      const spread = phase * fwhm / (2.355 * lambda);
      return (1 - Math.cos(phase) * Math.exp(-0.5 * spread ** 2)) / 2;
    }));
  }

  // Keep the signed components separate so residual birefringence can change
  // both the retardation and the orientation of the optical axes.
  function prepare(buffer) {
    const data = new DataView(buffer);
    const total = frame.width * frame.height;
    if (buffer.byteLength !== total / 2 * 6) throw Error('Incomplete stress field');
    const axial = new Float32Array(total);
    const u = new Float32Array(total), v = new Float32Array(total);
    const scale = thickness / (63000 * fringeValue); // orders per N per stored kPa
    for (let i = 0; i < total; i++) {
      const x = i % frame.width, row = Math.floor(i / frame.width);
      const offset = (row * frame.width / 2 + Math.min(x, frame.width - 1 - x)) * 6;
      const sx = data.getInt16(offset, true), sy = data.getInt16(offset + 2, true);
      // Reflection reverses shear. Apply the sign before adding the uniform P.
      const shear = data.getInt16(offset + 4, true) * (x < frame.width / 2 ? 1 : -1);
      axial[i] = sx / 63000; // MPa per N
      u[i] = (sx - sy) * scale;
      v[i] = 2 * shear * scale;
    }
    return { axial, u, v };
  }

  function start(buffer) {
    const { axial, u, v } = prepare(buffer);
    const bands = spectrum();
    const rgb = Uint8ClampedArray.from({ length: 4097 }, (_, i) => {
      const v = i / 4096;
      return 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);
    });
    const pixels = map.createImageData(frame.width, frame.height);
    const colors = pixels.data;
    const photo = fig.querySelector('.strip-crop');
    const [original, channel] = photo.querySelectorAll('img');
    // Minima of the median camera green profile, measured down from mid-height.
    for (const y of [-9.10, -2.35, 2.30, 5.95, 9.30]) {
      const tick = document.createElement('span');
      tick.style.top = (0.5 + y / width) * 100 + '%';
      photo.append(tick);
    }

    function draw() {
      const f = force.valueAsNumber, mono = green.checked;
      const includeResidual = residual.checked;
      const u0 = includeResidual ? A : 0, v0 = includeResidual ? P : 0;
      const stress = view.value === 'stress', aligned = view.value === 'parallel';
      const edge = 6 * f * arm / (thickness * width ** 2);
      const load = Number(f.toFixed(1)) + ' N';
      get('newtons').textContent = load;
      force.setAttribute('aria-valuetext', load + ' per inner pin');
      for (const button of presets) {
        const selected = Number(button.dataset.load) === f && button.hasAttribute('data-residual') === includeResidual;
        button.setAttribute('aria-pressed', selected);
      }
      const pitch = f ? fringeValue * width ** 3 / (12 * arm * f) : 0;
      const spacing = includeResidual ? (f ? 'Fringe spacing varies across the strip' : 'Uniform residual birefringence') :
        !f ? 'No fringes at zero load' : aligned ? 'Dark center at 0°' : '546 nm spacing ' + pitch.toFixed(2) + ' mm';
      get('values').textContent = 'Edge stress at midspan ' + (f ? '±' + edge.toFixed(2) : '0') + ' MPa · ' + spacing;
      const saddle = Number((2 * f).toFixed(1)) + ' N';
      get('context').textContent = f > 29.2
        ? 'The total load of ' + saddle + ' on the saddle exceeds the 58.4 N case modeled for the lever.'
        : 'Total load on the saddle ' + saddle;
      get('legend').hidden = !stress;
      get('model-label').textContent = (mono ? '546 nm' : 'Simulation') + (aligned ? ' · 0°' : ' · 45°');
      get('photo-label').textContent = mono ? 'Fig. 1 · Green' : 'Fig. 1 · Center window';
      original.hidden = mono;
      channel.hidden = !mono;
      photo.classList.toggle('show-ticks', mono);
      const description = includeResidual
        ? (f ? 'Bending and residual birefringence give unevenly spaced fringes.' : 'Uniform birefringence with no applied load.')
        : (!f ? 'The unloaded strip is dark.' : aligned ? 'The middle is dark with the polarizer along the strip.'
          : 'The bands are nearly evenly spaced between the inner pins.');
      windowView.setAttribute('aria-description', description);
      frame.setAttribute('aria-label', stress
        ? (f ? 'Bending stress at midspan. The top is in compression and the bottom in tension.' : 'Zero bending stress.')
        : description);

      // Draw the same field for both views so the 32 mm window matches the full strip.
      for (let i = 0; i < axial.length; i++) {
        const k = 4 * i;
        const a = u0 + u[i] * f, b = v0 + v[i] * f;
        const orderSquared = a * a + b * b;
        const nm = Math.round(wavelength * Math.sqrt(orderSquared));
        const amplitude = orderSquared ? 4096 * (aligned ? b * b : a * a) / orderSquared : 0;
        for (let c = 0; c < 3; c++) {
          colors[k + c] = rgb[Math.round(amplitude * bands[mono ? 3 : c][nm])];
        }
        colors[k + 3] = 255;
      }
      map.putImageData(pixels, 0, 0);
      model.drawImage(frame, 301, 0, 160, 127, 0, 0, 320, 254);
      if (stress) {
        // Fixed scale, clipped at ±5 MPa near the pin contacts.
        for (let i = 0; i < axial.length; i++) {
          const s = Math.min(1, Math.max(-1, axial[i] * f / 5));
          const t = Math.abs(s);
          colors[4 * i]     = 250 - t * (s < 0 ? 231 : 100);
          colors[4 * i + 1] = 250 - t * (s < 0 ? 178 : 241);
          colors[4 * i + 2] = 250 - t * (s < 0 ? 112 : 211);
        }
        map.putImageData(pixels, 0, 0);
      }
    }

    let pending = false;
    function update() {
      if (pending) return;
      pending = true;
      requestAnimationFrame(() => { pending = false; draw(); });
    }
    force.addEventListener('input', update);
    green.addEventListener('change', update);
    residual.addEventListener('change', update);
    view.addEventListener('change', update);
    for (const button of presets) button.addEventListener('click', () => {
      force.value = button.dataset.load;
      residual.checked = button.hasAttribute('data-residual');
      update();
    });
    draw();
    get('static').hidden = true;
    fig.querySelector('.strip-sim').hidden = false;
  }

  // Keep the dimensioned drawing if canvas or the numerical data are unavailable.
  if (!map || !model) return;
  fetch(fieldURL).then(response => {
    if (!response.ok) throw Error('Stress field unavailable');
    return response.arrayBuffer();
  }).then(start).catch(error => console.warn('Figure 5', error));
})();
