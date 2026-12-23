// A changing contour keeps the liquid edge moving as it crosses the viewport.
export function inkContour(x: number, y: number, radius: number, progress: number) {
  const phase = progress * 5.5;
  const extent = Math.max(0.5, radius * (1 - Math.pow(1 - progress, 1.55)) * 1.45);
  const point = (px: number, py: number) => `${px.toFixed(1)} ${py.toFixed(1)}`;
  const edge = (a: number) =>
    1 + 0.10 * Math.sin(3 * a + phase)
      + 0.075 * Math.sin(7 * a - phase * 1.4)
      + 0.045 * Math.sin(17 * a + phase * 2)
      + 0.024 * Math.sin(37 * a - phase * 3)
      + 0.012 * Math.sin(71 * a + phase * 4)
      + 0.045 * Math.pow(Math.max(0, Math.sin(29 * a + phase * 2)), 9);
  const bend = (a: number) => a
    + 0.043 * Math.sin(11 * a + phase)
    + 0.024 * Math.sin(27 * a - phase * 1.7)
    + 0.012 * Math.sin(57 * a + phase * 2.3);
  const count = 720;
  const points = Array.from({ length: count }, (_, i) => {
    const a = i * Math.PI * 2 / count;
    const r = extent * edge(a);
    const direction = bend(a);
    return [x + Math.cos(direction) * r, y + Math.sin(direction) * r];
  });
  const midpoint = (a: number[], b: number[]) => point((a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
  let path = `M ${midpoint(points[count - 1], points[0])}`;
  for (let i = 0; i < count; i++) {
    path += ` Q ${point(...points[i] as [number, number])} ${midpoint(points[i], points[(i + 1) % count])}`;
  }
  path += " Z";

  // Narrow openings and detached drops follow the moving rim.
  for (let i = 0; i < 36; i++) {
    const a = i * 2.399963 + 0.04 * Math.sin(phase + i);
    const co = Math.cos(bend(a));
    const si = Math.sin(bend(a));
    const seed = (Math.sin(i * 78.233 + 12.7) * 43758.5453) % 1;
    const variation = Math.abs(seed);
    const isOpening = i % 3 === 0;
    const r = extent * (edge(a) + (isOpening ? -0.065 : 0.035 + variation * 0.09));
    const length = extent * (0.012 + variation * 0.038);
    const width = extent * (0.002 + variation * 0.008);
    const cx = x + co * r;
    const cy = y + si * r;
    const local = (u: number, v: number) => point(cx + co * u - si * v, cy + si * u + co * v);
    path += ` M ${local(-length, 0)} C ${local(-length * 0.3, -width * 1.8)} ${local(length * 0.6, -width)} ${local(length, 0)} C ${local(length * 0.2, width * 0.5)} ${local(-length * 0.6, width)} ${local(-length, 0)} Z`;
  }
  return `path(evenodd, "${path}")`;
}
