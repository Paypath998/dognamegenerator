import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

const imageContent = {
  home: {
    heading: "Dog Name Generator",
    description: "Explore name ideas and find a sound that feels right.",
    label: "DOG NAME IDEAS",
  },
  tool: {
    heading: "Find a name that fits",
    description: "Browse names by style, meaning, and the details you choose.",
    label: "DOG NAME TOOLS",
  },
  "blog-index": {
    heading: "Dog Naming Guides",
    description: "Practical, original guidance for choosing and using a name.",
    label: "DOGNAMING ADVICE",
  },
  "blog-post": {
    heading: "Thoughtful names start with good questions",
    description: "Explore clear, useful guidance for life with your dog.",
    label: "DOGNAMING GUIDE",
  },
  "trust-page": {
    heading: "About DogNameGen",
    description: "Meet the site and learn how its information is presented.",
    label: "SITE INFORMATION",
  },
} as const;

const poppinsRegular = await readFile(
  join(process.cwd(), "assets", "fonts", "Poppins-Regular.ttf"),
);
const poppinsBold = await readFile(
  join(process.cwd(), "assets", "fonts", "Poppins-Bold.ttf"),
);

export function generateStaticParams() {
  return Object.keys(imageContent).map((kind) => ({ kind }));
}

export const dynamic = "force-static";
export const dynamicParams = false;

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ kind: string }> },
) {
  const { kind } = await params;
  const content = Object.entries(imageContent).find(
    ([candidate]) => candidate === kind,
  )?.[1];
  if (!content) {
    return new Response("Open Graph image not found", { status: 404 });
  }

  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "center",
          background:
            "linear-gradient(120deg, #FFF6EA 0%, #FFF6EA 60%, #FBE4C6 100%)",
          color: "#3A2415",
          display: "flex",
          fontFamily: "Poppins",
          height: "100%",
          justifyContent: "space-between",
          padding: "64px 78px",
          position: "relative",
          width: "100%",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            maxWidth: 700,
            position: "relative",
          }}
        >
          <div
            style={{
              alignItems: "center",
              display: "flex",
              gap: 16,
              marginBottom: 46,
            }}
          >
            <div
              style={{
                alignItems: "center",
                backgroundColor: "#F2A950",
                borderRadius: 18,
                display: "flex",
                height: 58,
                justifyContent: "center",
                width: 58,
              }}
            >
              <span style={{ color: "#3A2415", fontSize: 24, fontWeight: 700 }}>
                DG
              </span>
            </div>
            <span style={{ fontSize: 25, fontWeight: 700 }}>DogNameGen</span>
          </div>
          <span
            style={{
              color: "#1F8A8C",
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: 3,
              marginBottom: 18,
            }}
          >
            {content.label}
          </span>
          <div
            style={{
              color: "#C96A24",
              fontSize: 60,
              fontWeight: 700,
              lineHeight: 1.12,
              marginBottom: 22,
            }}
          >
            {content.heading}
          </div>
          <div
            style={{
              color: "#3A2415",
              fontSize: 27,
              lineHeight: 1.4,
              maxWidth: 630,
            }}
          >
            {content.description}
          </div>
        </div>
        <div
          style={{
            alignItems: "center",
            backgroundColor: "rgba(255, 246, 234, 0.9)",
            border: "3px solid rgba(201, 106, 36, 0.2)",
            borderRadius: 999,
            display: "flex",
            height: 330,
            justifyContent: "center",
            position: "relative",
            width: 330,
          }}
        >
          <div
            style={{
              backgroundColor: "#C96A24",
              borderRadius: "52% 52% 48% 48%",
              height: 132,
              left: 91,
              position: "absolute",
              top: 146,
              width: 148,
            }}
          />
          <div
            style={{
              backgroundColor: "#F2A950",
              borderRadius: "50%",
              height: 82,
              left: 36,
              position: "absolute",
              top: 89,
              width: 66,
            }}
          />
          <div
            style={{
              backgroundColor: "#F2A950",
              borderRadius: "50%",
              height: 82,
              left: 107,
              position: "absolute",
              top: 47,
              width: 66,
            }}
          />
          <div
            style={{
              backgroundColor: "#F2A950",
              borderRadius: "50%",
              height: 82,
              left: 180,
              position: "absolute",
              top: 47,
              width: 66,
            }}
          />
          <div
            style={{
              backgroundColor: "#F2A950",
              borderRadius: "50%",
              height: 82,
              left: 247,
              position: "absolute",
              top: 89,
              width: 66,
            }}
          />
        </div>
        <div
          style={{
            backgroundColor: "rgba(31, 138, 140, 0.12)",
            borderRadius: 999,
            height: 460,
            position: "absolute",
            right: -155,
            top: -190,
            width: 460,
          }}
        />
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        {
          name: "Poppins",
          data: poppinsRegular,
          style: "normal",
          weight: 400,
        },
        {
          name: "Poppins",
          data: poppinsBold,
          style: "normal",
          weight: 700,
        },
      ],
    },
  );
}
