export type DogPortraitVariant =
  | "retriever"
  | "bulldog"
  | "beagle"
  | "spaniel"
  | "dachshund";

type DogCardIllustrationProps = {
  variant: DogPortraitVariant;
};

const earShapes: Record<DogPortraitVariant, string> = {
  retriever: "M31 38C10 22 9 55 21 70c7 9 15 3 17-5zm58 0c21-16 22 17 10 32-7 9-15 3-17-5z",
  bulldog: "M31 39C16 26 15 48 22 54l12-3zm58 0c15-13 16 9 9 15l-12-3z",
  beagle: "M31 38C8 32 11 72 26 77c11 4 14-15 12-24zm58 0c23-6 20 34 5 39-11 4-14-15-12-24z",
  spaniel: "M32 37C10 25 8 68 24 79c12 8 18-8 17-21zm56 0c22-12 24 31 8 42-12 8-18-8-17-21z",
  dachshund: "M31 39C13 31 13 60 25 68l13-14zm58 0c18-8 18 21 6 29L82 54z",
};

const coatColors: Record<DogPortraitVariant, string> = {
  retriever: "#D98A3C",
  bulldog: "#C58A5B",
  beagle: "#B56B3D",
  spaniel: "#A95E35",
  dachshund: "#844A2B",
};

export function DogCardIllustration({ variant }: DogCardIllustrationProps) {
  return (
    <svg
      aria-label={`Illustration of a ${variant} dog`}
      className="dog-card-illustration"
      role="img"
      viewBox="0 0 120 108"
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse cx="60" cy="98" fill="#3A2415" opacity=".1" rx="36" ry="6" />
      <path d={earShapes[variant]} fill={coatColors[variant]} />
      <ellipse cx="60" cy="56" fill={coatColors[variant]} rx="39" ry="38" />
      <ellipse cx="60" cy="73" fill="#FFF0D7" rx="24" ry="16" />
      <ellipse cx="47" cy="54" fill="#3A2415" rx="4" ry="6" />
      <ellipse cx="73" cy="54" fill="#3A2415" rx="4" ry="6" />
      <circle cx="48.5" cy="52" fill="#FFFDF9" r="1.5" />
      <circle cx="74.5" cy="52" fill="#FFFDF9" r="1.5" />
      <ellipse cx="60" cy="70" fill="#3A2415" rx="7" ry="5" />
      <path
        d="M60 75c0 5-5 7-9 5m9-5c0 5 5 7 9 5"
        fill="none"
        stroke="#8E4B2B"
        strokeLinecap="round"
        strokeWidth="2"
      />
    </svg>
  );
}
