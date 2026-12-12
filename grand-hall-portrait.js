const columns = 8;
const rows = 11;
const depthLayers = 9;

function variation(index) {
  const value = Math.sin(index * 54.316 + 18.423) * 9268.427;
  return value - Math.floor(value);
}

function createGrid() {
  return Array.from({length: rows + 1}, (_, row) =>
    Array.from({length: columns + 1}, (_, column) => {
      const index = row * (columns + 1) + column;
      const shiftX = column === 0 || column === columns ? 0 : (variation(index) - .5) * .71;
      const shiftY = row === 0 || row === rows ? 0 : (variation(index + 51) - .5) * .7;
      return [(column + shiftX) / columns, (row + shiftY) / rows];
    }),
  );
}

function isCounterclockwise([ax, ay], [bx, by], [cx, cy]) {
  return (bx - ax) * (cy - ay) > (by - ay) * (cx - ax);
}

function appendQuad(positions, indices, corners, oppositeDiagonal = false) {
  const start = positions.length / 3;
  for (const corner of corners) positions.push(...corner);
  if (oppositeDiagonal) {
    indices.push(start, start + 1, start + 3, start + 1, start + 2, start + 3);
  } else {
    indices.push(start, start + 1, start + 2, start, start + 2, start + 3);
  }
}

function createFragments(THREE, width, height, distance) {
  const frontPositions = [];
  const frontIndices = [];
  const uvs = [];
  const sidePositions = [];
  const sideIndices = [];
  const grid = createGrid();

  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const index = row * columns + column;
      // Separate neighboring fragments in depth so facial features break up off-axis.
      const layer = (column * 3 + row * 5) % depthLayers;
      const jitter = (variation(index + 85) - .5) * .7;
      const z = ((layer + jitter) / (depthLayers - 1) - .5) * distance * .68;
      const thickness = (.0065 + variation(index + 33) * .0045) * distance;
      const polygon = [
        grid[row][column], grid[row][column + 1],
        grid[row + 1][column + 1], grid[row + 1][column],
      ];
      // A fragment is scaled toward the eye along the same projection rays as its pixels.
      const scale = (distance - z) / distance;
      const front = polygon.map(([u, v]) => [(u - .5) * width * scale, (v - .5) * height * scale, z]);
      const back = front.map(([x, y]) => [x, y, z - thickness]);
      const [a, b, c, d] = polygon;
      const oppositeDiagonal = !isCounterclockwise(a, b, c) || !isCounterclockwise(a, c, d);
      appendQuad(frontPositions, frontIndices, front, oppositeDiagonal);
      for (const uv of polygon) uvs.push(...uv);
      for (let corner = 0; corner < front.length; corner++) {
        const next = (corner + 1) % front.length;
        appendQuad(sidePositions, sideIndices, [front[corner], back[corner], back[next], front[next]]);
      }
    }
  }

  const fronts = new THREE.BufferGeometry();
  fronts.setAttribute("position", new THREE.Float32BufferAttribute(frontPositions, 3));
  fronts.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  fronts.setIndex(frontIndices);

  const sides = new THREE.BufferGeometry();
  sides.setAttribute("position", new THREE.Float32BufferAttribute(sidePositions, 3));
  sides.setIndex(sideIndices);
  sides.computeVertexNormals();

  return {fronts, sides};
}

function createDust(THREE, texture, width, height, distance) {
  const positions = [];
  for (let index = 1; index <= 90; index++) {
    positions.push(
      (variation(index * 4) - .5) * width * 2.76,
      (variation(index * 4 + 1) - .5) * height * 1.28,
      (variation(index * 4 + 2) - .5) * distance * .74,
    );
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  const material = new THREE.PointsMaterial({
    map: texture, size: distance * .0064, color: 0xffe0ae, opacity: .56,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false,
  });
  return new THREE.Points(geometry, material);
}

// At alignment the camera is at (0, 0, distance) in the group's coordinates,
// facing its origin. The supplied texture represents the whole finished portrait.
export function createGrandHallPortrait(THREE, texture, {width, height, distance, glowTexture}) {
  const group = new THREE.Group();
  const unaligned = new THREE.Group();
  const {fronts, sides} = createFragments(THREE, width, height, distance);
  const image = new THREE.MeshBasicMaterial({map: texture, side: THREE.DoubleSide, toneMapped: false});
  // Keep recognizable features hidden until the viewer is close to the alignment angle.
  const reveal = {value: 0};
  image.onBeforeCompile = (shader) => {
    shader.uniforms.portraitReveal = reveal;
    shader.fragmentShader = "uniform float portraitReveal;\n" + shader.fragmentShader.replace(
      "#include <map_fragment>",
      `#include <map_fragment>
       diffuseColor.rgb = mix(vec3(0.061, 0.045, 0.063), diffuseColor.rgb, portraitReveal);`,
    );
  };
  function setViewAngle(angle) {
    reveal.value = 1 - THREE.MathUtils.smoothstep(Math.abs(angle), 1.5, 9); // only clears very close to the right angle
  }
  const edges = new THREE.MeshStandardMaterial({
    color: 0x62402a, metalness: .47, roughness: .43, side: THREE.DoubleSide,
  });
  unaligned.add(new THREE.Mesh(fronts, image), new THREE.Mesh(sides, edges));
  if (glowTexture) unaligned.add(createDust(THREE, glowTexture, width, height, distance));

  const complete = new THREE.Mesh(new THREE.PlaneGeometry(width, height), image);
  complete.visible = false;
  group.add(unaligned, complete);

  return {
    group,
    setViewAngle,
    showAligned(aligned) {
      if (aligned) setViewAngle(0);
      unaligned.visible = !aligned;
      complete.visible = aligned;
    },
  };
}
