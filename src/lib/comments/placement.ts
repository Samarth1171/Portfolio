export type Box = {
  left: number;
  top: number;
  width: number;
  height: number;
};

export type ComposerPlace = {
  left: number;
  top: number;
  sheet: boolean;
  scrollY: number;
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function overlaps(a: Box, b: Box, gap = 0) {
  return !(
    a.left + a.width + gap <= b.left ||
    b.left + b.width + gap <= a.left ||
    a.top + a.height + gap <= b.top ||
    b.top + b.height + gap <= a.top
  );
}

function fitsViewport(
  box: Box,
  vw: number,
  vh: number,
  pad: number,
  topReserve: number,
  bottomReserve: number,
) {
  return (
    box.left >= pad &&
    box.top >= topReserve &&
    box.left + box.width <= vw - pad &&
    box.top + box.height <= vh - bottomReserve
  );
}

function closestPoint(box: Box, x: number, y: number) {
  return {
    x: clamp(x, box.left, box.left + box.width),
    y: clamp(y, box.top, box.top + box.height),
  };
}

export function connector(area: Box, box: Box) {
  const areaCenter = {
    x: area.left + area.width / 2,
    y: area.top + area.height / 2,
  };
  const boxCenter = {
    x: box.left + box.width / 2,
    y: box.top + box.height / 2,
  };
  const from = closestPoint(area, boxCenter.x, boxCenter.y);
  const to = closestPoint(box, areaCenter.x, areaCenter.y);
  return { x1: from.x, y1: from.y, x2: to.x, y2: to.y };
}

export function placeComposer({
  area,
  boxW,
  boxH,
  vw,
  vh,
  pad = 12,
  gap = 16,
  topReserve = 12,
  bottomReserve = 88,
  mobile = false,
}: {
  area: Box;
  boxW: number;
  boxH: number;
  vw: number;
  vh: number;
  pad?: number;
  gap?: number;
  topReserve?: number;
  bottomReserve?: number;
  mobile?: boolean;
}): ComposerPlace {
  if (mobile) {
    const sheetTop = Math.max(topReserve, vh - bottomReserve - boxH);
    let scrollY = 0;
    const visibleBottom = sheetTop - gap;
    if (area.top + area.height > visibleBottom) {
      scrollY = area.top + area.height - visibleBottom;
    } else if (area.top < topReserve) {
      scrollY = area.top - topReserve;
    }
    return { left: pad, top: sheetTop, sheet: true, scrollY };
  }

  const maxLeft = Math.max(pad, vw - pad - boxW);
  const maxTop = Math.max(topReserve, vh - bottomReserve - boxH);

  const accept = (left: number, top: number): ComposerPlace | null => {
    const box = { left, top, width: boxW, height: boxH };
    if (!fitsViewport(box, vw, vh, pad, topReserve, bottomReserve)) return null;
    if (overlaps(box, area, gap)) return null;
    return { left, top, sheet: false, scrollY: 0 };
  };

  const alignedTop = clamp(area.top, topReserve, maxTop);
  const alignedLeft = clamp(area.left, pad, maxLeft);
  const candidates: Array<[number, number]> = [
    [area.left + area.width + gap, area.top],
    [area.left + area.width + gap, alignedTop],
    [area.left - boxW - gap, area.top],
    [area.left - boxW - gap, alignedTop],
    [alignedLeft, area.top + area.height + gap],
    [area.left, area.top + area.height + gap],
    [alignedLeft, area.top - boxH - gap],
    [area.left, area.top - boxH - gap],
  ];

  for (const [left, top] of candidates) {
    const placed = accept(left, top);
    if (placed) return placed;
  }

  const desiredTop = topReserve + 8;
  const scrolledArea = { ...area, top: desiredTop };
  const afterScroll: Array<[number, number]> = [
    [scrolledArea.left + scrolledArea.width + gap, scrolledArea.top],
    [scrolledArea.left - boxW - gap, scrolledArea.top],
    [clamp(scrolledArea.left, pad, maxLeft), scrolledArea.top + scrolledArea.height + gap],
    [clamp(scrolledArea.left, pad, maxLeft), scrolledArea.top - boxH - gap],
  ];
  for (const [left, top] of afterScroll) {
    const placed = accept(left, clamp(top, topReserve, maxTop));
    if (placed) {
      return { ...placed, scrollY: area.top - desiredTop };
    }
  }

  const dockTop = Math.max(topReserve, vh - bottomReserve - boxH);
  const dockLeft = clamp(area.left, pad, maxLeft);
  const dock = { left: dockLeft, top: dockTop, width: boxW, height: boxH };
  const scrollY = overlaps(dock, area, gap)
    ? area.top + area.height + gap - dockTop
    : 0;
  return { left: dockLeft, top: dockTop, sheet: vw < 768, scrollY };
}
