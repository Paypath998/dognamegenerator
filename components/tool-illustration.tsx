import type { ToolIllustrationKind } from "@/data/tool-pages";

type ToolIllustrationProps = {
  kind: ToolIllustrationKind;
  alt: string;
};

export function ToolIllustration({ kind, alt }: ToolIllustrationProps) {
  return (
    <svg
      aria-label={alt}
      className="tool-benefit-illustration"
      height="72"
      role="img"
      viewBox="0 0 88 72"
      width="88"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect fill="#F2A950" height="62" rx="20" width="72" x="8" y="5" />
      <circle cx="69" cy="18" fill="#FFF6EA" opacity=".8" r="8" />
      {kind === "choice" && (
        <>
          <path
            d="M25 25h34a5 5 0 0 1 5 5v21a5 5 0 0 1-5 5H25a5 5 0 0 1-5-5V30a5 5 0 0 1 5-5z"
            fill="#FFFDF9"
          />
          <circle cx="32" cy="38" fill="#1F8A8C" r="5" />
          <path
            d="M42 36h15M42 43h10"
            stroke="#3A2415"
            strokeLinecap="round"
            strokeWidth="3"
          />
          <path
            d="m31 48 3 3 6-7"
            fill="none"
            stroke="#C96A24"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3"
          />
        </>
      )}
      {kind === "sound" && (
        <>
          <path
            d="M23 33h9l12-9v28l-12-9h-9z"
            fill="#FFFDF9"
            stroke="#3A2415"
            strokeLinejoin="round"
            strokeWidth="2"
          />
          <path
            d="M52 32c5 4 5 12 0 16m5-22c10 8 10 20 0 28"
            fill="none"
            stroke="#1F8A8C"
            strokeLinecap="round"
            strokeWidth="3"
          />
        </>
      )}
      {kind === "filter" && (
        <>
          <path
            d="M22 27h42M22 38h42M22 49h42"
            stroke="#FFFDF9"
            strokeLinecap="round"
            strokeWidth="5"
          />
          <circle cx="34" cy="27" fill="#1F8A8C" r="5" />
          <circle cx="53" cy="38" fill="#C96A24" r="5" />
          <circle cx="42" cy="49" fill="#1F8A8C" r="5" />
        </>
      )}
      {kind === "favorite" && (
        <>
          <path
            d="M44 53 24 36c-10-12 7-24 20-10 13-14 30-2 20 10z"
            fill="#C96A24"
            stroke="#FFFDF9"
            strokeLinejoin="round"
            strokeWidth="3"
          />
          <circle cx="29" cy="25" fill="#FFFDF9" opacity=".9" r="3" />
        </>
      )}
      {kind === "routine" && (
        <>
          <circle
            cx="44"
            cy="38"
            fill="#FFFDF9"
            r="20"
            stroke="#3A2415"
            strokeWidth="2"
          />
          <path
            d="M44 25v14l10 6"
            fill="none"
            stroke="#1F8A8C"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="4"
          />
          <path
            d="M27 17h-7v7m41 28h7v-7"
            fill="none"
            stroke="#C96A24"
            strokeLinecap="round"
            strokeWidth="3"
          />
        </>
      )}
      {kind === "meaning" && (
        <>
          <path
            d="M23 25h42v29H23z"
            fill="#FFFDF9"
            stroke="#3A2415"
            strokeLinejoin="round"
            strokeWidth="2"
          />
          <path
            d="M30 33h24M30 40h29M30 47h18"
            stroke="#1F8A8C"
            strokeLinecap="round"
            strokeWidth="3"
          />
          <circle cx="59" cy="24" fill="#C96A24" r="7" />
        </>
      )}
      {kind === "variety" && (
        <>
          <circle cx="31" cy="38" fill="#FFFDF9" r="13" />
          <circle cx="57" cy="38" fill="#FFFDF9" r="13" />
          <path
            d="m23 29-3-7 9 4m30 3 3-7-9 4M25 44c3 4 9 4 12 0m14 0c3 4 9 4 12 0"
            fill="none"
            stroke="#3A2415"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2.5"
          />
          <circle cx="31" cy="36" fill="#3A2415" r="1.5" />
          <circle cx="57" cy="36" fill="#3A2415" r="1.5" />
        </>
      )}
      {kind === "reroll" && (
        <>
          <path
            d="M27 31a19 19 0 0 1 31-5l4 4m0-10v10H52M61 45a19 19 0 0 1-31 5l-4-4m0 10V46h10"
            fill="none"
            stroke="#FFFDF9"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="4"
          />
          <circle cx="44" cy="38" fill="#1F8A8C" r="6" />
        </>
      )}
    </svg>
  );
}
