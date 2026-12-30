const shapes = [
  { type: "circle", width: 15, height: 15, opacity: 0.58 },
  {
    type: "square",
    width: 19,
    height: 19,
    rotation: "clockwise",
    duration: "20s",
    opacity: 0.66,
  },
  {
    type: "triangle",
    width: 18,
    height: 17,
    rotation: "counterclockwise",
    duration: "16s",
    opacity: 0.64,
  },
  {
    type: "hexagon",
    width: 23,
    height: 21,
    rotation: "clockwise",
    duration: "24s",
    opacity: 0.68,
    float: true,
    floatDuration: "9s",
  },
  {
    type: "diamond",
    width: 16,
    height: 16,
    rotation: "counterclockwise",
    duration: "18s",
    opacity: 0.62,
  },
  {
    type: "irregular",
    width: 25,
    height: 23,
    rotation: "clockwise",
    duration: "21s",
    opacity: 0.66,
    float: true,
    floatDuration: "8s",
  },
];

const layouts = [
  [
    ["8%", "17%"],
    ["76%", "12%"],
    ["88%", "64%"],
    ["43%", "80%"],
    ["22%", "48%"],
    ["61%", "26%"],
  ],
  [
    ["84%", "26%"],
    ["12%", "56%"],
    ["49%", "18%"],
    ["73%", "82%"],
    ["39%", "70%"],
    ["19%", "30%"],
  ],
  [
    ["25%", "12%"],
    ["60%", "73%"],
    ["88%", "44%"],
    ["15%", "36%"],
    ["74%", "16%"],
    ["44%", "85%"],
  ],
  [
    ["67%", "23%"],
    ["24%", "76%"],
    ["52%", "54%"],
    ["84%", "18%"],
    ["8%", "33%"],
    ["74%", "83%"],
  ],
];

const polygons = {
  triangle: "12,2 22,21 2,21",
  hexagon: "6,2 18,2 23,12 18,22 6,22 1,12",
  diamond: "12,2 22,12 12,22 2,12",
  irregular: "4,2 19,1 23,9 18,21 8,23 1,13",
};

export function GeometryField({ layoutIndex = 0 }) {
  const positions = layouts[layoutIndex % layouts.length];

  return (
    <div className="geometry-field" aria-hidden="true">
      {shapes.map((shape, index) => {
        const [left, top] = positions[index];
        const points = polygons[shape.type];

        const shapeClass = `geometry-shape geometry-${shape.type}${
          shape.float ? " geometry-float" : ""
        }`;
        const artClass = `geometry-art${points ? " geometry-vector" : ""}${
          shape.rotation ? ` geometry-spin-${shape.rotation}` : ""
        }`;

        const shapeStyle = {
          left,
          top,
          width: `${shape.width}px`,
          height: `${shape.height}px`,
          "--geometry-opacity": shape.opacity,
          "--geometry-float-speed": shape.float ? shape.floatDuration : undefined,
        };

        const artStyle = shape.rotation
          ? { "--geometry-speed": shape.duration }
          : undefined;

        return (
          <span key={shape.type} className={shapeClass} style={shapeStyle}>
            {points ? (
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className={artClass}
                style={artStyle}
              >
                <polygon points={points} />
              </svg>
            ) : (
              <span className={artClass} style={artStyle} />
            )}
          </span>
        );
      })}
    </div>
  );
}
