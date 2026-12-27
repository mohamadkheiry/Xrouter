export const PROVIDER_SIZE = { width: 186, height: 54 };
export const ROUTER_SIZE = { width: 160, height: 54 };

const gap = 20;
const columnStep = PROVIDER_SIZE.width + gap;
const rowStep = PROVIDER_SIZE.height + gap;

function centeredPosition(x, y, size) {
  return { x: x - size.width / 2, y: y - size.height / 2 };
}

// Keep each edge inside the empty space between the router and the facing
// side of its provider. Equal angular spacing cannot guarantee this for wide cards.
export function getTopologyLayout(count) {
  // Up to four providers fit above and below the router. For larger sets,
  // keep roughly twice as many cards on the sides as on the shorter rows.
  const across = count <= 4 ? count : Math.min(count - 2, Math.max(4, Math.round(count / 3)));
  const top = Math.ceil(across / 2);
  const bottom = across - top;
  const right = Math.ceil((count - across) / 2);
  const left = count - across - right;

  // Reserve at least one row of space for links next to the central card.
  const outerColumn = (top - 1) * columnStep / 2;
  const outerRow = (right - 1) * rowStep / 2;
  const sideX = PROVIDER_SIZE.width / 2 + Math.max(ROUTER_SIZE.width / 2 + rowStep, outerColumn + 2 * gap);
  const rowY = Math.max(right ? 174 : 130, outerRow + rowStep);

  const providers = [];
  function addSide(length, sourceHandle, targetHandle, center) {
    for (let i = 0; i < length; i++) {
      const [x, y] = center(i - (length - 1) / 2);
      providers.push({
        position: centeredPosition(x, y, PROVIDER_SIZE),
        sourceHandle,
        targetHandle,
      });
    }
  }

  addSide(top, "top", "bottom", (i) => [i * columnStep, -rowY]);
  addSide(right, "right", "left", (i) => [sideX, i * rowStep]);
  addSide(bottom, "bottom", "top", (i) => [-i * columnStep, rowY]);
  addSide(left, "left", "right", (i) => [-sideX, -i * rowStep]);
  return { router: centeredPosition(0, 0, ROUTER_SIZE), providers };
}
