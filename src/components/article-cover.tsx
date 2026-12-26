import type { Category } from "@/lib/posts";

type ArticleCoverProps = {
  category: Category;
  slug: string;
  title: string;
  className?: string;
};

function hashString(value: string) {
  let hash = 2166136261;
  for (const character of value) {
    hash = Math.imul(hash ^ character.charCodeAt(0), 16777619);
  }
  return hash >>> 0;
}

function createRandom(seed: number) {
  let value = seed;
  return () => {
    value = (Math.imul(value, 1664525) + 1013904223) >>> 0;
    return value / 0x100000000;
  };
}

export function ArticleCover({
  category,
  slug,
  title,
  className = "",
}: ArticleCoverProps) {
  const random = createRandom(hashString(`${category}:${slug}`));
  const rings = Array.from({ length: 4 }, (_, index) => ({
    cx: 690 + random() * 370,
    cy: 110 + random() * 480,
    radius: 48 + random() * 185,
    width: 3 + random() * 15,
    opacity: 0.18 + random() * 0.38,
    index,
  }));
  const bars = Array.from({ length: 7 }, (_, index) => ({
    x: 90 + index * 42 + random() * 28,
    height: 80 + random() * 390,
    width: 8 + random() * 38,
    opacity: 0.22 + random() * 0.48,
  }));
  const points = Array.from({ length: 7 }, (_, index) => {
    const angle = (Math.PI * 2 * index) / 7;
    const radius = 130 + random() * 165;
    return `${820 + Math.cos(angle) * radius},${350 + Math.sin(angle) * radius}`;
  }).join(" ");
  const issueNumber = (hashString(slug) % 98) + 1;

  return (
    <div className={`article-cover ${className}`} data-category={category}>
      <svg
        aria-label={`${category} editorial illustration for ${title}`}
        className="block h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        viewBox="0 0 1200 700"
      >
        <rect width="1200" height="700" fill="var(--cover-ground)" />
        <g
          fill="none"
          opacity="0.22"
          stroke="var(--cover-line)"
          strokeWidth="1"
        >
          {Array.from({ length: 11 }, (_, index) => (
            <path d={`M${index * 120} 0v700`} key={`v-${index}`} />
          ))}
          {Array.from({ length: 7 }, (_, index) => (
            <path d={`M0 ${index * 116}h1200`} key={`h-${index}`} />
          ))}
        </g>
        <g fill="none" stroke="var(--cover-pop)">
          {rings.map((ring) => (
            <circle
              cx={ring.cx}
              cy={ring.cy}
              key={ring.index}
              opacity={ring.opacity}
              r={ring.radius}
              strokeWidth={ring.width}
            />
          ))}
        </g>
        <polygon
          fill="var(--cover-shape)"
          opacity="0.9"
          points={points}
        />
        <g fill="var(--cover-pop)">
          {bars.map((bar, index) => (
            <rect
              height={bar.height}
              key={index}
              opacity={bar.opacity}
              width={bar.width}
              x={bar.x}
              y={700 - bar.height}
            />
          ))}
        </g>
        <path
          d={`M 0 ${170 + (issueNumber % 5) * 42} C 290 80, 460 660, 760 310 S 1040 130, 1200 450`}
          fill="none"
          opacity="0.88"
          stroke="var(--cover-ink)"
          strokeWidth="5"
        />
        <circle cx="820" cy="350" fill="var(--cover-ink)" r="13" />
        <text
          fill="var(--cover-ink)"
          fontFamily="Arial, Helvetica, sans-serif"
          fontSize="18"
          fontWeight="700"
          letterSpacing="4"
          x="56"
          y="64"
        >
          BRAINPOWER / FIELD NOTES
        </text>
        <text
          fill="var(--cover-ink)"
          fontFamily="Arial, Helvetica, sans-serif"
          fontSize="17"
          fontWeight="700"
          letterSpacing="3"
          x="56"
          y="656"
        >
          {category.toUpperCase()} · NO. {String(issueNumber).padStart(2, "0")}
        </text>
      </svg>
    </div>
  );
}
