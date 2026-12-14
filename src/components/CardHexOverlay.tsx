// Crisp vector hexagon cluster tucked into the bottom-right corner on card hover.
export default function CardHexOverlay() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 260 180"
      fill="none"
      className="absolute bottom-0 right-0 w-52 sm:w-64 h-auto opacity-0 group-hover:opacity-35 transition-opacity duration-300 pointer-events-none select-none"
    >
      {/* Filled glowing hexagons */}
      <polygon
        points="160,115 178,105 196,115 196,136 178,146 160,136"
        fill="#38bdf8"
        fillOpacity="0.45"
      />
      <polygon
        points="199,115 217,105 235,115 235,136 217,146 199,136"
        fill="#38bdf8"
        fillOpacity="0.3"
      />
      <polygon
        points="180,149 198,139 216,149 216,170 198,180 180,170"
        fill="#38bdf8"
        fillOpacity="0.55"
      />
      <polygon
        points="219,149 237,139 255,149 255,170 237,180 219,170"
        fill="#38bdf8"
        fillOpacity="0.25"
      />
      <polygon
        points="141,149 159,139 177,149 177,170 159,180 141,170"
        fill="#38bdf8"
        fillOpacity="0.35"
      />
      <polygon
        points="180,81 198,71 216,81 216,102 198,112 180,102"
        fill="#38bdf8"
        fillOpacity="0.22"
      />

      {/* Outlined wireframe hexagons */}
      <polygon
        points="141,81 159,71 177,81 177,102 159,112 141,102"
        stroke="#7dd3fc"
        strokeOpacity="0.55"
        strokeWidth="1.2"
      />
      <polygon
        points="219,81 237,71 255,81 255,102 237,112 219,102"
        stroke="#7dd3fc"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      <polygon
        points="160,47 178,37 196,47 196,68 178,78 160,68"
        stroke="#7dd3fc"
        strokeOpacity="0.4"
        strokeWidth="1.2"
      />
      <polygon
        points="199,47 217,37 235,47 235,68 217,78 199,68"
        stroke="#7dd3fc"
        strokeOpacity="0.3"
        strokeWidth="1.2"
      />
      <polygon
        points="122,115 140,105 158,115 158,136 140,146 122,136"
        stroke="#7dd3fc"
        strokeOpacity="0.4"
        strokeWidth="1.2"
      />
      <polygon
        points="103,149 121,139 139,149 139,170 121,180 103,170"
        stroke="#7dd3fc"
        strokeOpacity="0.25"
        strokeWidth="1.2"
      />
      <polygon
        points="180,13 198,3 216,13 216,34 198,44 180,34"
        stroke="#7dd3fc"
        strokeOpacity="0.25"
        strokeWidth="1"
      />
    </svg>
  );
}
