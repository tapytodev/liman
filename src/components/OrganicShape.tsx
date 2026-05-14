type Props = {
  className?: string;
  variant?: "blob1" | "blob2" | "leaf" | "wave";
  color?: string;
};

export default function OrganicShape({
  className = "",
  variant = "blob1",
  color = "currentColor",
}: Props) {
  const paths: Record<string, string> = {
    blob1:
      "M44.6 -55.5C57.3 -45.1 66.1 -29.5 68.3 -13.2C70.4 3.1 65.8 20.1 56 33.5C46.1 47 31 56.9 14.3 61.8C-2.5 66.7 -20.9 66.6 -36.2 58.7C-51.5 50.7 -63.7 35 -68.5 17.4C-73.3 -0.2 -70.7 -19.7 -60.7 -34.1C-50.8 -48.5 -33.4 -57.7 -16.4 -60.8C0.6 -63.9 17.4 -60.9 32.5 -60.4C42 -60 42.8 -56.5 44.6 -55.5Z",
    blob2:
      "M38.6 -49.7C50.6 -39.6 60.9 -27.4 65.3 -12.9C69.8 1.6 68.4 18.5 60.1 31.1C51.8 43.7 36.6 52.1 20.8 56.7C5 61.3 -11.4 62.1 -25.5 56.2C-39.5 50.3 -51.2 37.7 -57.1 23.1C-63 8.5 -63.2 -8 -57 -21.4C-50.7 -34.7 -38.1 -45 -24.6 -53.9C-11.2 -62.8 3.1 -70.4 14.9 -68.3C26.6 -66.1 35.8 -54.2 38.6 -49.7Z",
    leaf: "M50 5C70 15 80 35 75 55C70 75 50 90 30 85C15 80 5 65 5 50C5 30 25 -5 50 5Z",
    wave: "M0,40 C20,20 40,60 60,40 C80,20 100,60 120,40 L120,80 L0,80 Z",
  };

  const viewBox =
    variant === "leaf"
      ? "0 0 100 100"
      : variant === "wave"
      ? "0 0 120 80"
      : "-80 -80 160 160";

  return (
    <svg
      viewBox={viewBox}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path d={paths[variant]} fill={color} />
    </svg>
  );
}
