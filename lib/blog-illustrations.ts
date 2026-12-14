import type { BlogIllustrationKind } from "@/data/blog-posts";

const illustrations: Record<BlogIllustrationKind, { background: string; accent: string; mark: string }> = {
  compass: {
    background: "#FCE2B8",
    accent: "#C96A24",
    mark: '<circle cx="595" cy="86" r="44" fill="#FFF6EA"/><path d="m595 55 12 31-12 31-12-31z" fill="#1F8A8C"/>',
  },
  puppy: {
    background: "#F9E8C9",
    accent: "#C96A24",
    mark: '<path d="M566 83h58m-43-15-15 15 15 15m28-30 15 15-15 15" fill="none" stroke="#1F8A8C" stroke-linecap="round" stroke-linejoin="round" stroke-width="8"/>',
  },
  small: {
    background: "#F7E5CB",
    accent: "#1F8A8C",
    mark: '<circle cx="580" cy="72" r="12" fill="#C96A24"/><circle cx="614" cy="94" r="18" fill="#F2A950"/><circle cx="575" cy="117" r="7" fill="#1F8A8C"/>',
  },
  large: {
    background: "#F8E2BF",
    accent: "#C96A24",
    mark: '<path d="m552 127 48-72 49 72z" fill="#1F8A8C"/><path d="m580 91 20-36 24 36z" fill="#FFF6EA"/>',
  },
  cute: {
    background: "#F9E5D5",
    accent: "#C96A24",
    mark: '<path d="M600 121 568 93c-20-24 13-45 32-19 19-26 52-5 32 19z" fill="#C96A24"/>',
  },
  funny: {
    background: "#F8E6B7",
    accent: "#1F8A8C",
    mark: '<circle cx="600" cy="89" r="38" fill="#F2A950" stroke="#C96A24" stroke-width="6"/><path d="M570 89h60m-30-30v60" stroke="#FFF6EA" stroke-width="6"/>',
  },
  unique: {
    background: "#E8EFD8",
    accent: "#1F8A8C",
    mark: '<path d="m600 46 12 29 31 2-24 19 8 30-27-17-27 17 8-30-24-19 31-2z" fill="#F2A950"/>',
  },
  classic: {
    background: "#F1E3CE",
    accent: "#C96A24",
    mark: '<path d="M560 60h34c10 0 15 6 15 15v55h-34c-9 0-15-6-15-15zm49 15c0-9 6-15 15-15h20v70h-35z" fill="#FFF6EA" stroke="#1F8A8C" stroke-width="6"/>',
  },
  food: {
    background: "#F8E8BF",
    accent: "#C96A24",
    mark: '<path d="M559 92h82l-10 42h-62z" fill="#F2A950" stroke="#1F8A8C" stroke-width="6"/><path d="M574 78c0-12 12-12 12 0m14-8c0-12 12-12 12 0m14 8c0-12 12-12 12 0" fill="none" stroke="#C96A24" stroke-linecap="round" stroke-width="6"/>',
  },
  girl: {
    background: "#F7E2D9",
    accent: "#C96A24",
    mark: '<circle cx="600" cy="90" r="13" fill="#F2A950"/><circle cx="600" cy="64" r="15" fill="#1F8A8C"/><circle cx="626" cy="90" r="15" fill="#1F8A8C"/><circle cx="600" cy="116" r="15" fill="#1F8A8C"/><circle cx="574" cy="90" r="15" fill="#1F8A8C"/>',
  },
  boy: {
    background: "#E6EBDA",
    accent: "#1F8A8C",
    mark: '<path d="m600 48 13 27 30 4-22 21 5 30-26-14-27 14 5-30-22-21 30-4z" fill="#F2A950"/>',
  },
  "first-week": {
    background: "#F6E9CE",
    accent: "#C96A24",
    mark: '<rect x="562" y="56" width="76" height="76" rx="12" fill="#FFF6EA" stroke="#1F8A8C" stroke-width="6"/><path d="M562 78h76m-55-32v22m34-22v22m-36 28h10m13 0h10m-33 16h10" stroke="#C96A24" stroke-linecap="round" stroke-width="6"/>',
  },
  syllables: {
    background: "#E5EFEA",
    accent: "#1F8A8C",
    mark: '<path d="M558 61h84v55h-34l-22 19v-19h-28z" fill="#FFF6EA" stroke="#C96A24" stroke-width="6"/><circle cx="580" cy="89" r="5" fill="#1F8A8C"/><circle cx="600" cy="89" r="5" fill="#1F8A8C"/><circle cx="620" cy="89" r="5" fill="#1F8A8C"/>',
  },
  calling: {
    background: "#E0EFEC",
    accent: "#1F8A8C",
    mark: '<path d="M560 72c18 16 18 38 0 54m18-67c26 22 26 58 0 80m42-67c-18 16-18 38 0 54m-18-67c-26 22-26 58 0 80" fill="none" stroke="#C96A24" stroke-linecap="round" stroke-width="7"/>',
  },
  calm: {
    background: "#E5E9D7",
    accent: "#1F8A8C",
    mark: '<path d="M613 51a43 43 0 1 0 29 70 39 39 0 0 1-29-70z" fill="#F2A950"/><circle cx="564" cy="60" r="5" fill="#C96A24"/><circle cx="644" cy="54" r="6" fill="#1F8A8C"/>',
  },
  playful: {
    background: "#F8E5B9",
    accent: "#C96A24",
    mark: '<circle cx="600" cy="90" r="38" fill="#F2A950" stroke="#1F8A8C" stroke-width="6"/><path d="M575 66 624 114m0-48-49 48" stroke="#FFF6EA" stroke-width="7"/>',
  },
  brave: {
    background: "#E5E9D4",
    accent: "#1F8A8C",
    mark: '<path d="m600 48 42 17v31c0 25-18 43-42 56-24-13-42-31-42-56V65z" fill="#F2A950" stroke="#C96A24" stroke-width="6"/><path d="m580 94 14 14 27-32" fill="none" stroke="#FFF6EA" stroke-linecap="round" stroke-linejoin="round" stroke-width="7"/>',
  },
  smart: {
    background: "#E5EFE8",
    accent: "#1F8A8C",
    mark: '<path d="M560 59h33c10 0 16 6 16 16v59h-34c-9 0-15-6-15-15zm49 16c0-10 6-16 16-16h18v75h-34z" fill="#FFF6EA" stroke="#C96A24" stroke-width="6"/>',
  },
  adopted: {
    background: "#F2E5D4",
    accent: "#C96A24",
    mark: '<path d="m555 90 45-37 45 37v45h-90z" fill="#FFF6EA" stroke="#1F8A8C" stroke-linejoin="round" stroke-width="6"/><path d="M589 135v-34h22v34" fill="#F2A950" stroke="#C96A24" stroke-width="5"/>',
  },
  checklist: {
    background: "#E7EBDD",
    accent: "#1F8A8C",
    mark: '<rect x="569" y="53" width="62" height="80" rx="9" fill="#FFF6EA" stroke="#C96A24" stroke-width="6"/><path d="m581 77 7 7 13-15m-20 33 7 7 13-15m8-15h12m-12 30h12" fill="none" stroke="#1F8A8C" stroke-linecap="round" stroke-linejoin="round" stroke-width="6"/>',
  },
};

export function blogIllustrationDataUrl(kind: BlogIllustrationKind): string {
  const { background, accent, mark } = illustrations[kind];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="760" height="360" viewBox="0 0 760 360"><rect width="760" height="360" rx="32" fill="${background}"/><circle cx="170" cy="83" r="47" fill="#FFF6EA" opacity=".8"/><circle cx="683" cy="282" r="68" fill="#FFF6EA" opacity=".7"/><path d="M90 275h580" stroke="#C96A24" stroke-linecap="round" stroke-width="5" opacity=".3"/><path d="M265 225c-3-50 24-90 76-90 37 0 59 20 64 50 42-7 76 16 76 48v39H260z" fill="#F2A950" stroke="#3A2415" stroke-linejoin="round" stroke-width="7"/><path d="m308 145-18-46c-3-9 6-16 14-10l47 37m58 1 19-46c4-9 16-8 18 2l8 57" fill="#C96A24" stroke="#3A2415" stroke-linejoin="round" stroke-width="7"/><circle cx="379" cy="180" r="61" fill="#F2A950" stroke="#3A2415" stroke-width="7"/><ellipse cx="399" cy="195" rx="8" ry="6" fill="#3A2415"/><path d="M394 211q-16 15-31 0" fill="none" stroke="#3A2415" stroke-linecap="round" stroke-width="5"/><circle cx="360" cy="174" r="5" fill="#3A2415"/><path d="M278 265v35m51-35v35m92-31v31m38-31v31" stroke="#3A2415" stroke-linecap="round" stroke-width="12"/><path d="M267 223q-35-5-42-34" fill="none" stroke="${accent}" stroke-linecap="round" stroke-width="12"/><path d="M300 226h146" stroke="#1F8A8C" stroke-linecap="round" stroke-width="14"/><circle cx="334" cy="227" r="6" fill="#FFF6EA"/><g>${mark}</g></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
