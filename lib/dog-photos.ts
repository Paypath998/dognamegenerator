export type DogPhoto = {
  src: string;
  alt: string;
};

const photo = (filename: string, alt: string): DogPhoto => ({
  src: `/images/real-dogs/${filename}.jpg`,
  alt,
});

export const toolDogPhotos: Record<
  "male" | "female" | "puppy" | "any",
  DogPhoto[]
> = {
  male: [
    photo(
      "golden-retriever-smile",
      "A smiling golden retriever sitting outdoors with a flower",
    ),
    photo(
      "dog-portrait-natural",
      "A friendly brown dog looking toward the camera in a grassy field",
    ),
    photo(
      "dog-walking",
      "A happy dog enjoying a walk outside",
    ),
  ],
  female: [
    photo(
      "dog-companion-portrait",
      "A cheerful beagle looking at the camera with its tongue out",
    ),
    photo(
      "dog-at-home",
      "A relaxed dog sitting beside a bright home window",
    ),
    photo(
      "small-dog-portrait",
      "A small dog sitting calmly outdoors",
    ),
  ],
  puppy: [
    photo(
      "puppy-labrador",
      "A yellow Labrador puppy sitting and looking upward",
    ),
    photo(
      "puppy-smile",
      "A young Cavalier puppy resting its paws on a soft blanket",
    ),
    photo(
      "puppy-outdoors",
      "A fluffy Chow Chow wearing white sunglasses indoors",
    ),
  ],
  any: [
    photo(
      "playful-dog",
      "A happy dog playing outside in a green park",
    ),
    photo(
      "dogs-playing",
      "Two friendly dogs playing together on a sunlit path",
    ),
    photo(
      "dog-with-friend",
      "A friendly dog sharing a playful moment with a companion",
    ),
    photo(
      "dog-meeting-owner",
      "A joyful dog greeting its owner at home",
    ),
  ],
};

export const blogFeaturedPhotos: Record<string, DogPhoto> = {
  "how-to-choose-the-perfect-name-for-your-dog": photo(
    "dog-companion-portrait",
    "A cheerful beagle looking attentively toward the camera",
  ),
  "how-to-name-a-puppy-a-step-by-step-guide": photo(
    "puppy-labrador",
    "A yellow Labrador puppy sitting for a portrait",
  ),
  "best-names-for-small-dogs": photo(
    "small-dog-portrait",
    "A small dog sitting on a garden path",
  ),
  "best-names-for-large-dogs": photo(
    "dog-in-field",
    "A large dog standing in an open grassy field",
  ),
  "cute-dog-names-and-how-to-pick-one": photo(
    "golden-retriever-smile",
    "A gentle golden retriever holding a flower in its mouth",
  ),
  "funny-dog-names-that-still-work-at-the-park": photo(
    "dog-outdoors",
    "A curious dog enjoying time outside in a garden",
  ),
  "unique-dog-names-nobody-else-is-using": photo(
    "dog-with-friend",
    "Two dogs enjoying a friendly run together",
  ),
  "classic-dog-names-that-never-go-out-of-style": photo(
    "dog-sitting",
    "A calm dog sitting attentively for a portrait",
  ),
  "food-inspired-dog-names": photo(
    "dog-resting",
    "A relaxed dog resting comfortably at home",
  ),
  "girl-dog-names-sweet-strong-and-stylish-ideas": photo(
    "happy-dog-portrait",
    "A happy beagle smiling in a close-up portrait",
  ),
  "boy-dog-names-strong-friendly-and-fun-ideas": photo(
    "golden-retriever-smile",
    "A confident golden retriever sitting outdoors",
  ),
  "puppy-names-for-your-first-week-together": photo(
    "puppy-smile",
    "A young Cavalier puppy resting its paws on a soft blanket",
  ),
  "how-long-should-a-dog-name-be": photo(
    "puppy-smile",
    "A playful puppy running toward the camera",
  ),
  "dog-names-that-are-easy-to-call-and-train-with": photo(
    "dogs-playing",
    "Two dogs responding to each other during outdoor play",
  ),
  "names-for-calm-dogs": photo(
    "dog-at-home",
    "A calm dog sitting quietly beside a window",
  ),
  "names-for-playful-and-energetic-dogs": photo(
    "playful-dog",
    "An energetic dog playing in a grassy park",
  ),
  "names-for-brave-and-confident-dogs": photo(
    "dog-portrait-natural",
    "A confident dog looking alert in a field",
  ),
  "names-for-smart-dogs": photo(
    "dog-walking",
    "An attentive dog exploring outdoors with its owner",
  ),
  "should-you-rename-an-adopted-dog": photo(
    "adopted-dog",
    "A friendly adopted dog resting in a welcoming home",
  ),
  "dog-naming-mistakes-to-avoid": photo(
    "dog-meeting-owner",
    "A joyful dog greeting a person at home",
  ),
};

export const aboutDogPhoto = photo(
  "about-dog",
  "A friendly dog relaxing beside its owner at home",
);

export const inspirationDogPhotos: Array<
  DogPhoto & { name: string; breed: string }
> = [
  {
    ...photo(
      "golden-retriever-smile",
      "Sunny the Golden Retriever sitting with a flower",
    ),
    name: "Sunny",
    breed: "Golden Retriever",
  },
  {
    ...photo(
      "dog-companion-portrait",
      "Mochi the Beagle smiling at the camera",
    ),
    name: "Mochi",
    breed: "Beagle",
  },
  {
    ...photo(
      "dogs-playing",
      "Cooper playing with a friend outdoors",
    ),
    name: "Cooper",
    breed: "Corgi mix",
  },
  {
    ...photo(
      "dog-at-home",
      "Luna sitting calmly beside a window",
    ),
    name: "Luna",
    breed: "Spaniel mix",
  },
  {
    ...photo(
      "small-dog-portrait",
      "Biscuit the small dog sitting in a garden",
    ),
    name: "Biscuit",
    breed: "Terrier mix",
  },
];
