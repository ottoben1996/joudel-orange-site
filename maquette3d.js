// Maison Joudel — Maquette 3D architecturale WebGL (vrais volumes OpenStreetMap d'Orange)
// Zéro dépendance externe, rendu 60 fps mis en veille hors écran, accessible (prefers-reduced-motion).
(() => {
  "use strict";

  const data = window.QUARTIER_ORANGE;
  const conteneur = document.getElementById("maquette-3d");
  if (!data || !conteneur) return;

  const canvas = conteneur.querySelector(".maquette-canvas");
  const couchePins = conteneur.querySelector(".maquette-pins");
  const boussole = document.getElementById("maquette-boussole");
  const noteEl = document.getElementById("carte-note");
  const boutonsVue = Array.from(document.querySelectorAll("[data-vue-3d]"));
  const btnZoomPlus = document.getElementById("maquette-zoom-plus");
  const btnZoomMoins = document.getElementById("maquette-zoom-moins");
  const btnReset = document.getElementById("maquette-reset");

  const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const gl =
    canvas.getContext("webgl", { antialias: true, alpha: false, powerPreference: "high-performance" }) ||
    canvas.getContext("experimental-webgl", { antialias: true, alpha: false });

  if (!gl) {
    conteneur.classList.add("sans-webgl");
    return;
  }

  /* ---------- Utilitaires géométriques : triangulation par coupe d'oreilles ---------- */
  function aireSignee(pts) {
    let a = 0;
    for (let i = 0, n = pts.length; i < n; i++) {
      const p1 = pts[i];
      const p2 = pts[(i + 1) % n];
      a += p1[0] * p2[1] - p2[0] * p1[1];
    }
    return a * 0.5;
  }

  function pointDansTriangle(px, pz, ax, az, bx, bz, cx, cz) {
    const v0x = cx - ax, v0z = cz - az;
    const v1x = bx - ax, v1z = bz - az;
    const v2x = px - ax, v2z = pz - az;
    const dot00 = v0x * v0x + v0z * v0z;
    const dot01 = v0x * v1x + v0z * v1z;
    const dot02 = v0x * v2x + v0z * v2z;
    const dot11 = v1x * v1x + v1z * v1z;
    const dot12 = v1x * v2x + v1z * v2z;
    const denom = dot00 * dot11 - dot01 * dot01;
    if (Math.abs(denom) < 1e-8) return false;
    const inv = 1 / denom;
    const u = (dot11 * dot02 - dot01 * dot12) * inv;
    const v = (dot00 * dot12 - dot01 * dot02) * inv;
    return u >= -1e-5 && v >= -1e-5 && u + v <= 1 + 1e-5;
  }

  function trianguler(poly) {
    const n = poly.length;
    if (n < 3) return [];
    const idx = [];
    for (let i = 0; i < n; i++) idx.push(i);
    // Garantit une orientation CCW en (x, z)
    if (aireSignee(poly) < 0) idx.reverse();

    const tris = [];
    let garde = n * 4;
    while (idx.length > 3 && garde-- > 0) {
      let coupe = false;
      const m = idx.length;
      for (let i = 0; i < m; i++) {
        const i0 = idx[(i - 1 + m) % m];
        const i1 = idx[i];
        const i2 = idx[(i + 1) % m];
        const a = poly[i0], b = poly[i1], c = poly[i2];
        const cross = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
        if (cross <= 1e-6) continue;

        let contient = false;
        for (let j = 0; j < m; j++) {
          const k = idx[j];
          if (k === i0 || k === i1 || k === i2) continue;
          if (pointDansTriangle(poly[k][0], poly[k][1], a[0], a[1], b[0], b[1], c[0], c[1])) {
            contient = true;
            break;
          }
        }
        if (!contient) {
          tris.push(i0, i1, i2);
          idx.splice(i, 1);
          coupe = true;
          break;
        }
      }
      if (!coupe) break;
    }
    if (idx.length === 3) tris.push(idx[0], idx[1], idx[2]);
    return tris;
  }

  /* ---------- Construction des maillages 3D (sol, rues, 662 bâtiments, arêtes, trajets) ---------- */
  const solidPos = [];
  const solidNorm = [];
  const solidCol = [];
  const edgePos = [];
  const edgeCol = [];

  const pushTri = (ax, ay, az, bx, by, bz, cx, cy, cz, nx, ny, nz, r, g, b) => {
    solidPos.push(ax, ay, az, bx, by, bz, cx, cy, cz);
    solidNorm.push(nx, ny, nz, nx, ny, nz, nx, ny, nz);
    solidCol.push(r, g, b, r, g, b, r, g, b);
  };

  const pushEdge = (ax, ay, az, bx, by, bz, r, g, b, a) => {
    edgePos.push(ax, ay, az, bx, by, bz);
    edgeCol.push(r, g, b, a, r, g, b, a);
  };

  // 1. Socle circulaire en pierre ivoire
  const R = 360;
  const segs = 64;
  for (let i = 0; i < segs; i++) {
    const a1 = (i / segs) * Math.PI * 2;
    const a2 = ((i + 1) / segs) * Math.PI * 2;
    pushTri(
      0, 0, 0,
      Math.cos(a2) * R, 0, Math.sin(a2) * R,
      Math.cos(a1) * R, 0, Math.sin(a1) * R,
      0, 1, 0,
      0.935, 0.916, 0.876,
    );
  }

  // Cercles topographiques discrets autour de la boutique (50m, 120m, 220m)
  [48, 120, 220].forEach((rad, ri) => {
    const steps = 96;
    const col = ri === 0 ? [0.69, 0.5, 0.16, 0.45] : [0.08, 0.08, 0.07, 0.08];
    for (let i = 0; i < steps; i++) {
      const a1 = (i / steps) * Math.PI * 2;
      const a2 = ((i + 1) / steps) * Math.PI * 2;
      pushEdge(Math.cos(a1) * rad, 0.14, Math.sin(a1) * rad, Math.cos(a2) * rad, 0.14, Math.sin(a2) * rad, col[0], col[1], col[2], col[3]);
    }
  });

  // 2. Réseau routier réel d'Orange
  for (const rd of data.roads) {
    const pts = rd.p;
    const hw = rd.w * 0.5;
    const y = rd.k ? 0.1 : 0.06;
    const col = rd.k ? [0.988, 0.98, 0.96] : [0.965, 0.953, 0.926];
    for (let i = 0; i < pts.length - 1; i++) {
      const [x1, z1] = pts[i];
      const [x2, z2] = pts[i + 1];
      const dx = x2 - x1;
      const dz = z2 - z1;
      const len = Math.hypot(dx, dz);
      if (len < 0.2) continue;
      const px = (-dz / len) * hw;
      const pz = (dx / len) * hw;
      pushTri(x1 + px, y, z1 + pz, x2 + px, y, z2 + pz, x2 - px, y, z2 - pz, 0, 1, 0, col[0], col[1], col[2]);
      pushTri(x1 + px, y, z1 + pz, x2 - px, y, z2 - pz, x1 - px, y, z1 - pz, 0, 1, 0, col[0], col[1], col[2]);
    }
  }

  // 3. 662 bâtiments réels extrudés en 3D
  for (const b of data.buildings) {
    const pts = b.p;
    const h = b.h;
    const isJoudel = Boolean(b.j);
    const roofCol = isJoudel ? [0.83, 0.66, 0.29] : [0.965, 0.949, 0.914];
    const wallCol = isJoudel ? [0.11, 0.11, 0.095] : [0.89, 0.865, 0.815];
    const edgeRgba = isJoudel ? [0.84, 0.67, 0.3, 0.95] : [0.18, 0.16, 0.13, 0.16];

    // Toit triangulé
    const tris = trianguler(pts);
    for (let i = 0; i < tris.length; i += 3) {
      const a = pts[tris[i]];
      const c = pts[tris[i + 1]];
      const d = pts[tris[i + 2]];
      pushTri(a[0], h, a[1], d[0], h, d[1], c[0], h, c[1], 0, 1, 0, roofCol[0], roofCol[1], roofCol[2]);
    }

    // Murs extrudés + arêtes architecturales
    const cw = aireSignee(pts) < 0;
    for (let i = 0, n = pts.length; i < n; i++) {
      const p1 = pts[i];
      const p2 = pts[(i + 1) % n];
      const dx = p2[0] - p1[0];
      const dz = p2[1] - p1[1];
      const len = Math.hypot(dx, dz);
      if (len < 0.1) continue;
      // Normale sortante
      const nx = (cw ? -dz : dz) / len;
      const nz = (cw ? dx : -dx) / len;

      pushTri(p1[0], 0, p1[1], p2[0], 0, p2[1], p2[0], h, p2[1], nx, 0, nz, wallCol[0], wallCol[1], wallCol[2]);
      pushTri(p1[0], 0, p1[1], p2[0], h, p2[1], p1[0], h, p1[1], nx, 0, nz, wallCol[0], wallCol[1], wallCol[2]);

      // Vitrine lumineuse et bandeau laiton sur les façades de la Maison Joudel
      if (isJoudel && len > 3.0) {
        const inset = 0.14;
        const off = 0.08;
        const ux = dx / len, uz = dz / len;
        const ax = p1[0] + ux * inset + nx * off, az = p1[1] + uz * inset + nz * off;
        const bx = p2[0] - ux * inset + nx * off, bz = p2[1] - uz * inset + nz * off;
        // Vitrine chaude ambrée (rez-de-chaussée 0.4m -> 3.2m)
        pushTri(ax, 0.4, az, bx, 0.4, bz, bx, 3.2, bz, nx, 0, nz, 0.99, 0.78, 0.42);
        pushTri(ax, 0.4, az, bx, 3.2, bz, ax, 3.2, az, nx, 0, nz, 0.99, 0.78, 0.42);
        // Bandeau d'enseigne or laiton (3.45m -> 4.15m)
        pushTri(ax, 3.45, az, bx, 3.45, bz, bx, 4.15, bz, nx, 0, nz, 0.84, 0.67, 0.30);
        pushTri(ax, 3.45, az, bx, 4.15, bz, ax, 4.15, az, nx, 0, nz, 0.84, 0.67, 0.30);
      }

      pushEdge(p1[0], h + 0.05, p1[1], p2[0], h + 0.05, p2[1], edgeRgba[0], edgeRgba[1], edgeRgba[2], edgeRgba[3]);
      if (isJoudel || len > 5.5) {
        pushEdge(p1[0], 0.05, p1[1], p1[0], h + 0.05, p1[1], edgeRgba[0], edgeRgba[1], edgeRgba[2], edgeRgba[3] * 0.7);
      }
    }
  }

  // Boîtes englobantes des bâtiments pour éviter qu'un arbre n'intersecte un mur
  const batBounds = data.buildings.map((b) => {
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (const p of b.p) {
      if (p[0] < minX) minX = p[0];
      if (p[0] > maxX) maxX = p[0];
      if (p[1] < minZ) minZ = p[1];
      if (p[1] > maxZ) maxZ = p[1];
    }
    return [minX - 1.8, maxX + 1.8, minZ - 1.8, maxZ + 1.8];
  });
  function estLibreBatiment(x, z) {
    for (let i = 0; i < batBounds.length; i++) {
      const bb = batBounds[i];
      if (x >= bb[0] && x <= bb[1] && z >= bb[2] && z <= bb[3]) return false;
    }
    return true;
  }

  // Platanes provençaux stylisés le long des axes principaux d'Orange
  function ajouterArbre(tx, tz, taille) {
    const troncR = 0.34 * taille;
    const troncH = 3.2 * taille;
    const courR = 2.35 * taille;
    const cy = troncH + courR * 0.65;
    const cTronc = [0.42, 0.34, 0.25];
    const cFeuille = [0.34, 0.45, 0.26];
    const cFeuilleClair = [0.43, 0.54, 0.33];

    // Tronc carré discret
    const s = troncR;
    const faces = [
      [[-s, -s], [s, -s], 0, -1],
      [[s, -s], [s, s], 1, 0],
      [[s, s], [-s, s], 0, 1],
      [[-s, s], [-s, -s], -1, 0],
    ];
    for (const [a, b, nx, nz] of faces) {
      pushTri(tx + a[0], 0, tz + a[1], tx + b[0], 0, tz + b[1], tx + b[0], troncH, tz + b[1], nx, 0, nz, cTronc[0], cTronc[1], cTronc[2]);
      pushTri(tx + a[0], 0, tz + a[1], tx + b[0], troncH, tz + b[1], tx + a[0], troncH, tz + a[1], nx, 0, nz, cTronc[0], cTronc[1], cTronc[2]);
    }
    // Houppier octaédrique architectural (léger & sculptural)
    const haut = cy + courR * 0.95;
    const bas = cy - courR * 0.65;
    const ring = [[courR, 0], [0, courR], [-courR, 0], [0, -courR]];
    for (let i = 0; i < 4; i++) {
      const p1 = ring[i], p2 = ring[(i + 1) % 4];
      const nx = (p1[0] + p2[0]) * 0.5 / courR, nz = (p1[1] + p2[1]) * 0.5 / courR;
      pushTri(tx + p1[0], cy, tz + p1[1], tx + p2[0], cy, tz + p2[1], tx, haut, tz, nx, 0.6, nz, cFeuilleClair[0], cFeuilleClair[1], cFeuilleClair[2]);
      pushTri(tx + p2[0], cy, tz + p2[1], tx + p1[0], cy, tz + p1[1], tx, bas, tz, nx, -0.5, nz, cFeuille[0], cFeuille[1], cFeuille[2]);
    }
  }

  let arbreIdx = 0;
  for (const rd of data.roads) {
    if (!rd.k || rd.p.length < 2) continue;
    let cumul = 14;
    for (let i = 0; i < rd.p.length - 1; i++) {
      const [x1, z1] = rd.p[i];
      const [x2, z2] = rd.p[i + 1];
      const len = Math.hypot(x2 - x1, z2 - z1);
      if (len < 0.5) continue;
      const dx = (x2 - x1) / len, dz = (z2 - z1) / len;
      const px = -dz * (rd.w * 0.5 + 1.3), pz = dx * (rd.w * 0.5 + 1.3);
      while (cumul < len) {
        const cote = arbreIdx % 2 === 0 ? 1 : -1;
        const ax = x1 + dx * cumul + px * cote;
        const az = z1 + dz * cumul + pz * cote;
        const distOrig = Math.hypot(ax, az);
        if (distOrig < 270 && distOrig > 14 && estLibreBatiment(ax, az)) {
          ajouterArbre(ax, az, 0.92 + (arbreIdx % 3) * 0.11);
        }
        arbreIdx++;
        cumul += 26;
      }
      cumul -= len;
    }
  }

  // Halo lumineux doré à la base de Maison Joudel
  const beaconSteps = 48;
  for (let i = 0; i < beaconSteps; i++) {
    const a1 = (i / beaconSteps) * Math.PI * 2;
    const a2 = ((i + 1) / beaconSteps) * Math.PI * 2;
    pushEdge(Math.cos(a1) * 14, 0.25, Math.sin(a1) * 14, Math.cos(a2) * 14, 0.25, Math.sin(a2) * 14, 0.83, 0.66, 0.29, 0.85);
  }
  // Tige verticale dorée au-dessus du toit de Joudel
  pushEdge(0, data.joudel.h, 0, 0, data.joudel.h + 15, 0, 0.83, 0.66, 0.29, 0.95);

  // 4. Rubans 3D des trajets piétons (Ventoux & Parking Arc)
  function creerRubanRoute(pts, largeur) {
    const pos = [];
    const dist = [];
    let cum = 0;
    const hw = largeur * 0.5;
    const y = 0.55;
    for (let i = 0; i < pts.length - 1; i++) {
      const [x1, z1] = pts[i];
      const [x2, z2] = pts[i + 1];
      const dx = x2 - x1;
      const dz = z2 - z1;
      const len = Math.hypot(dx, dz);
      if (len < 0.1) continue;
      const px = (-dz / len) * hw;
      const pz = (dx / len) * hw;
      const d1 = cum;
      const d2 = cum + len;
      cum = d2;

      pos.push(
        x1 + px, y, z1 + pz,
        x2 + px, y, z2 + pz,
        x2 - px, y, z2 - pz,
        x1 + px, y, z1 + pz,
        x2 - px, y, z2 - pz,
        x1 - px, y, z1 - pz,
      );
      dist.push(d1, d2, d2, d1, d2, d1);
    }
    return { pos: new Float32Array(pos), dist: new Float32Array(dist), total: cum };
  }

  const rubans = {
    ventoux: creerRubanRoute(data.routes.ventoux, 3.6),
    parking: creerRubanRoute(data.routes.parking, 4.2),
  };

  /* ---------- Compilation Shaders WebGL ---------- */
  function compile(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  }

  function creerProg(vs, fs) {
    const p = gl.createProgram();
    gl.attachShader(p, compile(gl.VERTEX_SHADER, vs));
    gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(p);
    return p;
  }

  // Shader bâtiments & sol : lumière provençale + AO verticale + brume papier radiale
  const progSolide = creerProg(
    `
    attribute vec3 aPos;
    attribute vec3 aNorm;
    attribute vec3 aCol;
    uniform mat4 uMVP;
    varying vec3 vNorm;
    varying vec3 vCol;
    varying vec3 vWorld;
    void main() {
      vNorm = aNorm;
      vCol = aCol;
      vWorld = aPos;
      gl_Position = uMVP * vec4(aPos, 1.0);
    }`,
    `
    precision mediump float;
    varying vec3 vNorm;
    varying vec3 vCol;
    varying vec3 vWorld;
    void main() {
      vec3 sun = normalize(vec3(0.55, 0.82, 0.36));
      vec3 fill = normalize(vec3(-0.6, 0.45, -0.5));
      float ndl = max(dot(vNorm, sun), 0.0);
      float ndf = max(dot(vNorm, fill), 0.0);
      float lum = 0.72 + ndl * 0.28 + ndf * 0.07;
      // Occlusion ambiante douce à la base des façades
      float ao = mix(0.86, 1.0, smoothstep(0.0, 4.2, vWorld.y));
      vec3 col = vCol * lum * (vNorm.y > 0.9 ? 1.0 : ao);
      // Brume radiale vers le papier ivoire #F1EDE4
      float dist = length(vWorld.xz);
      float fog = smoothstep(195.0, 345.0, dist);
      vec3 papier = vec3(0.945, 0.929, 0.894);
      gl_FragColor = vec4(mix(col, papier, fog), 1.0);
    }`,
  );

  // Shader arêtes architecturales
  const progAretes = creerProg(
    `
    attribute vec3 aPos;
    attribute vec4 aCol;
    uniform mat4 uMVP;
    varying vec4 vCol;
    varying vec3 vWorld;
    void main() {
      vCol = aCol;
      vWorld = aPos;
      gl_Position = uMVP * vec4(aPos, 1.0);
    }`,
    `
    precision mediump float;
    varying vec4 vCol;
    varying vec3 vWorld;
    void main() {
      float fog = smoothstep(185.0, 325.0, length(vWorld.xz));
      gl_FragColor = vec4(vCol.rgb, vCol.a * (1.0 - fog));
    }`,
  );

  // Shader ruban de trajet piéton animé
  const progRoute = creerProg(
    `
    attribute vec3 aPos;
    attribute float aDist;
    uniform mat4 uMVP;
    varying float vDist;
    void main() {
      vDist = aDist;
      gl_Position = uMVP * vec4(aPos, 1.0);
    }`,
    `
    precision mediump float;
    uniform vec3 uColor;
    uniform float uTime;
    uniform float uProgress;
    uniform float uTotal;
    varying float vDist;
    void main() {
      float limite = uTotal * uProgress;
      if (vDist > limite) discard;
      float onde = 0.78 + 0.22 * sin(vDist * 0.22 - uTime * 3.8);
      vec3 col = mix(uColor, vec3(0.98, 0.94, 0.82), smoothstep(0.88, 1.0, onde) * 0.45);
      gl_FragColor = vec4(col, 0.94);
    }`,
  );

  /* ---------- Buffers GPU ---------- */
  function makeBuf(arr) {
    const b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, arr instanceof Float32Array ? arr : new Float32Array(arr), gl.STATIC_DRAW);
    return b;
  }

  const bufSolidPos = makeBuf(solidPos);
  const bufSolidNorm = makeBuf(solidNorm);
  const bufSolidCol = makeBuf(solidCol);
  const solidCount = solidPos.length / 3;

  const bufEdgePos = makeBuf(edgePos);
  const bufEdgeCol = makeBuf(edgeCol);
  const edgeCount = edgePos.length / 3;

  const routeBuffers = {
    ventoux: { pos: makeBuf(rubans.ventoux.pos), dist: makeBuf(rubans.ventoux.dist), count: rubans.ventoux.pos.length / 3, total: rubans.ventoux.total, col: [0.275, 0.38, 0.204] },
    parking: { pos: makeBuf(rubans.parking.pos), dist: makeBuf(rubans.parking.dist), count: rubans.parking.pos.length / 3, total: rubans.parking.total, col: [0.69, 0.502, 0.157] },
  };

  /* ---------- Maths matrices 4×4 ---------- */
  function perspective(fov, aspect, near, far) {
    const f = 1 / Math.tan(fov * 0.5);
    const nf = 1 / (near - far);
    return new Float32Array([
      f / aspect, 0, 0, 0,
      0, f, 0, 0,
      0, 0, (far + near) * nf, -1,
      0, 0, 2 * far * near * nf, 0,
    ]);
  }

  function lookAt(ex, ey, ez, tx, ty, tz) {
    let zx = ex - tx, zy = ey - ty, zz = ez - tz;
    let zl = Math.hypot(zx, zy, zz) || 1;
    zx /= zl; zy /= zl; zz /= zl;
    let xx = zz, xy = 0, xz = -zx; // cross(up(0,1,0), z)
    let xl = Math.hypot(xx, xy, xz) || 1;
    xx /= xl; xz /= xl;
    const yx = zy * xz - zz * xy;
    const yy = zz * xx - zx * xz;
    const yz = zx * xy - zy * xx;
    return new Float32Array([
      xx, yx, zx, 0,
      xy, yy, zy, 0,
      xz, yz, zz, 0,
      -(xx * ex + xy * ey + xz * ez),
      -(yx * ex + yy * ey + yz * ez),
      -(zx * ex + zy * ey + zz * ez),
      1,
    ]);
  }

  function mul4(a, b) {
    const o = new Float32Array(16);
    for (let c = 0; c < 4; c++) {
      for (let r = 0; r < 4; r++) {
        o[c * 4 + r] =
          a[0 * 4 + r] * b[c * 4 + 0] +
          a[1 * 4 + r] * b[c * 4 + 1] +
          a[2 * 4 + r] * b[c * 4 + 2] +
          a[3 * 4 + r] * b[c * 4 + 3];
      }
    }
    return o;
  }

  /* ---------- Caméra orbitale, presets et labels HTML 3D-projetés ---------- */
  const VUES = {
    quartier: { yaw: -0.58, pitch: 0.68, dist: 225, tx: 0, tz: -6, route: null, note: "Glissez pour pivoter la maquette 3D du quartier · 337 av. de Champlain" },
    boutique: { yaw: -1.08, pitch: 0.44, dist: 96, tx: 0, tz: 0, route: null, note: "Focus sur la maison Joudel · angle avenue de Champlain, Orange" },
    ventoux: { yaw: -0.42, pitch: 0.62, dist: 168, tx: 18, tz: -36, route: "ventoux", note: "Arrêt Ventoux (ligne 1) → 1 min à pied par l’avenue de Champlain" },
    parking: { yaw: 0.48, pitch: 0.72, dist: 365, tx: -95, tz: 132, route: "parking", note: "Parking de l’Arc de Triomphe → 4 min à pied en remontant vers la boutique" },
  };

  const cam = { yaw: VUES.quartier.yaw, pitch: VUES.quartier.pitch, dist: VUES.quartier.dist, tx: 0, tz: -6 };
  const cible = { ...cam };
  let routeActive = null;
  let routeProg = 0;
  let estEnDrag = false;
  let autoDerive = !reduit;
  let visible = false;
  let rafId = 0;

  // Création des repères HTML projetés en 3D
  const pinsDom = data.landmarks.map((lm) => {
    const el = document.createElement("button");
    el.type = "button";
    el.className = `pin-3d pin-3d-${lm.id}`;
    el.innerHTML = `<span class="pin-3d-puce"></span><span class="pin-3d-pile"><span class="pin-3d-titre">${lm.label}</span><span class="pin-3d-sub">${lm.sub}</span></span>`;
    el.addEventListener("click", () => {
      appliquerVue(lm.id === "joudel" ? "boutique" : lm.id);
    });
    couchePins.appendChild(el);
    return { lm, el };
  });

  function appliquerVue(nom) {
    const v = VUES[nom] || VUES.quartier;
    cible.yaw = v.yaw;
    cible.pitch = v.pitch;
    cible.dist = v.dist;
    cible.tx = v.tx;
    cible.tz = v.tz;
    routeActive = v.route;
    routeProg = 0;
    autoDerive = nom === "quartier" && !reduit;

    boutonsVue.forEach((b) => b.classList.toggle("actif", b.getAttribute("data-vue-3d") === nom));
    if (noteEl) noteEl.textContent = v.note;
    demarrerRendu();
  }

  boutonsVue.forEach((btn) => {
    btn.addEventListener("click", () => appliquerVue(btn.getAttribute("data-vue-3d")));
  });

  if (btnZoomPlus) {
    btnZoomPlus.addEventListener("click", () => {
      cible.dist = Math.max(72, cible.dist * 0.78);
      autoDerive = false;
      demarrerRendu();
    });
  }
  if (btnZoomMoins) {
    btnZoomMoins.addEventListener("click", () => {
      cible.dist = Math.min(440, cible.dist * 1.25);
      autoDerive = false;
      demarrerRendu();
    });
  }
  if (btnReset) {
    btnReset.addEventListener("click", () => appliquerVue("quartier"));
  }

  // Interaction glisser pour pivoter 360° (souris & tactile)
  let dragX = 0;
  let dragY = 0;
  canvas.addEventListener("pointerdown", (e) => {
    estEnDrag = true;
    autoDerive = false;
    dragX = e.clientX;
    dragY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
    conteneur.classList.add("en-rotation");
    demarrerRendu();
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!estEnDrag) return;
    const dx = e.clientX - dragX;
    const dy = e.clientY - dragY;
    dragX = e.clientX;
    dragY = e.clientY;
    cible.yaw -= dx * 0.0075;
    cible.pitch = Math.max(0.32, Math.min(1.26, cible.pitch + dy * 0.0055));
    demarrerRendu();
  });
  const finDrag = () => {
    estEnDrag = false;
    conteneur.classList.remove("en-rotation");
  };
  canvas.addEventListener("pointerup", finDrag);
  canvas.addEventListener("pointercancel", finDrag);

  /* ---------- Dimensionnement Retina + Boucle de rendu ---------- */
  let cssW = 800;
  let cssH = 440;

  function redimensionner() {
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    cssW = r.width;
    cssH = r.height;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pw = Math.round(cssW * dpr);
    const ph = Math.round(cssH * dpr);
    if (canvas.width !== pw || canvas.height !== ph) {
      canvas.width = pw;
      canvas.height = ph;
    }
    gl.viewport(0, 0, canvas.width, canvas.height);
    dessiner(performance.now());
  }

  const ro = new ResizeObserver(redimensionner);
  ro.observe(canvas);

  function dessiner(t) {
    const sec = t * 0.001;
    if (autoDerive && !estEnDrag && !reduit) {
      cible.yaw += 0.00055;
    }

    const k = reduit ? 1 : 0.1;
    cam.yaw += (cible.yaw - cam.yaw) * k;
    cam.pitch += (cible.pitch - cam.pitch) * k;
    cam.dist += (cible.dist - cam.dist) * k;
    cam.tx += (cible.tx - cam.tx) * k;
    cam.tz += (cible.tz - cam.tz) * k;

    if (routeActive && routeProg < 1) {
      routeProg = Math.min(1, routeProg + (reduit ? 1 : 0.025));
    }

    const ex = cam.tx + Math.sin(cam.yaw) * Math.cos(cam.pitch) * cam.dist;
    const ey = Math.sin(cam.pitch) * cam.dist;
    const ez = cam.tz + Math.cos(cam.yaw) * Math.cos(cam.pitch) * cam.dist;

    const proj = perspective((38 * Math.PI) / 180, cssW / Math.max(1, cssH), 2, 1600);
    const view = lookAt(ex, ey, ez, cam.tx, 2, cam.tz);
    const mvp = mul4(proj, view);

    gl.clearColor(0.945, 0.929, 0.894, 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.disable(gl.BLEND);

    // 1. Bâtiments + sol + rues
    gl.useProgram(progSolide);
    gl.uniformMatrix4fv(gl.getUniformLocation(progSolide, "uMVP"), false, mvp);

    const locPos = gl.getAttribLocation(progSolide, "aPos");
    const locNorm = gl.getAttribLocation(progSolide, "aNorm");
    const locCol = gl.getAttribLocation(progSolide, "aCol");

    gl.bindBuffer(gl.ARRAY_BUFFER, bufSolidPos);
    gl.enableVertexAttribArray(locPos);
    gl.vertexAttribPointer(locPos, 3, gl.FLOAT, false, 0, 0);

    gl.bindBuffer(gl.ARRAY_BUFFER, bufSolidNorm);
    gl.enableVertexAttribArray(locNorm);
    gl.vertexAttribPointer(locNorm, 3, gl.FLOAT, false, 0, 0);

    gl.bindBuffer(gl.ARRAY_BUFFER, bufSolidCol);
    gl.enableVertexAttribArray(locCol);
    gl.vertexAttribPointer(locCol, 3, gl.FLOAT, false, 0, 0);

    gl.drawArrays(gl.TRIANGLES, 0, solidCount);

    // 2. Arêtes architecturales fines
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(progAretes);
    gl.uniformMatrix4fv(gl.getUniformLocation(progAretes, "uMVP"), false, mvp);

    const ePos = gl.getAttribLocation(progAretes, "aPos");
    const eCol = gl.getAttribLocation(progAretes, "aCol");
    gl.bindBuffer(gl.ARRAY_BUFFER, bufEdgePos);
    gl.enableVertexAttribArray(ePos);
    gl.vertexAttribPointer(ePos, 3, gl.FLOAT, false, 0, 0);

    gl.bindBuffer(gl.ARRAY_BUFFER, bufEdgeCol);
    gl.enableVertexAttribArray(eCol);
    gl.vertexAttribPointer(eCol, 4, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.LINES, 0, edgeCount);

    // 3. Trajet piéton animé en 3D
    if (routeActive && routeBuffers[routeActive]) {
      const rb = routeBuffers[routeActive];
      gl.useProgram(progRoute);
      gl.uniformMatrix4fv(gl.getUniformLocation(progRoute, "uMVP"), false, mvp);
      gl.uniform3fv(gl.getUniformLocation(progRoute, "uColor"), rb.col);
      gl.uniform1f(gl.getUniformLocation(progRoute, "uTime"), sec);
      gl.uniform1f(gl.getUniformLocation(progRoute, "uProgress"), routeProg);
      gl.uniform1f(gl.getUniformLocation(progRoute, "uTotal"), rb.total);

      const rPos = gl.getAttribLocation(progRoute, "aPos");
      const rDist = gl.getAttribLocation(progRoute, "aDist");
      gl.bindBuffer(gl.ARRAY_BUFFER, rb.pos);
      gl.enableVertexAttribArray(rPos);
      gl.vertexAttribPointer(rPos, 3, gl.FLOAT, false, 0, 0);

      gl.bindBuffer(gl.ARRAY_BUFFER, rb.dist);
      gl.enableVertexAttribArray(rDist);
      gl.vertexAttribPointer(rDist, 1, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.TRIANGLES, 0, rb.count);
    }

    // 4. Projection live des repères HTML + boussole Nord
    for (const { lm, el } of pinsDom) {
      const x = lm.x, y = lm.y, z = lm.z;
      const cx = mvp[0] * x + mvp[4] * y + mvp[8] * z + mvp[12];
      const cy = mvp[1] * x + mvp[5] * y + mvp[9] * z + mvp[13];
      const cw = mvp[3] * x + mvp[7] * y + mvp[11] * z + mvp[15];
      if (cw <= 0.1) {
        el.style.opacity = "0";
        el.style.pointerEvents = "none";
        continue;
      }
      const sx = (cx / cw * 0.5 + 0.5) * cssW;
      const sy = (1 - (cy / cw * 0.5 + 0.5)) * cssH;
      const dedans = sx > -40 && sx < cssW + 40 && sy > -20 && sy < cssH + 20;
      el.style.opacity = dedans ? "1" : "0";
      el.style.pointerEvents = dedans ? "auto" : "none";
      el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -100%)`;
      el.classList.toggle("actif", routeActive === lm.id);
    }

    if (boussole) {
      boussole.style.transform = `rotate(${((cam.yaw * 180) / Math.PI).toFixed(1)}deg)`;
    }
  }

  function boucle(t) {
    if (!visible || document.visibilityState !== "visible") {
      rafId = 0;
      return;
    }
    dessiner(t);
    const camAuRepos =
      Math.abs(cible.yaw - cam.yaw) < 0.0006 &&
      Math.abs(cible.pitch - cam.pitch) < 0.0006 &&
      Math.abs(cible.dist - cam.dist) < 0.1 &&
      Math.abs(cible.tx - cam.tx) < 0.1 &&
      Math.abs(cible.tz - cam.tz) < 0.1;

    if (!estEnDrag && !autoDerive && !routeActive && camAuRepos) {
      rafId = 0;
      return;
    }
    rafId = requestAnimationFrame(boucle);
  }

  function demarrerRendu() {
    if (!visible || rafId) return;
    if (reduit) {
      dessiner(performance.now());
      return;
    }
    rafId = requestAnimationFrame(boucle);
  }

  const io = new IntersectionObserver(
    (entrees) => {
      visible = entrees[0].isIntersecting;
      if (visible) {
        redimensionner();
        demarrerRendu();
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    },
    { threshold: 0.05 },
  );
  io.observe(conteneur);

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && visible) demarrerRendu();
  });

  appliquerVue("quartier");
})();
