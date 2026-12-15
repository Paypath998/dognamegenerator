export type DogPhoto = {
  src: string;
  alt: string;
};

const photo = (filename: string, alt: string): DogPhoto => ({
  src: `/images/real-dogs/${filename}.jpg`,
  alt,
});

export const playfulDogPhoto = photo(
  "playful-dog",
  "A happy dog playing outside in a green park",
);

export function getDifferentDogPhoto(
  photos: readonly DogPhoto[],
  currentSrc: string,
): DogPhoto {
  if (photos.length === 0) {
    throw new Error("Cannot select a dog photo from an empty collection.");
  }

  const alternatives = photos.filter((item) => item.src !== currentSrc);
  const choices = alternatives.length > 0 ? alternatives : photos;
  const selected = choices[Math.floor(Math.random() * choices.length)];
  if (!selected) {
    throw new Error("Unable to select a dog photo.");
  }
  return selected;
}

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
      "A golden retriever puppy wearing a red collar indoors",
    ),
    photo(
      "dog-walking",
      "Two Corgis sitting together outdoors on grass",
    ),
    photo("brown-dog-cliff", "A short-coated brown dog standing on a rocky cliff"),
    photo("black-dog-mountain", "A woman sitting beside her black dog on a mountain"),
    photo("dog-running-water", "A brown and white dog running through shallow water"),
    photo("collie-wildflowers", "A border collie among wildflowers in a mountain meadow"),
    photo("golden-retriever-field", "A golden retriever standing in a green field"),
    photo("dogs-with-scarves", "Two dogs wearing blue and white scarves"),
    photo("family-dog-meadow", "Two women walking with a brown dog on a country road"),
    photo("forest-walk-dog", "A person walking a dog along a wooded trail"),
    photo("dog-crosswalk", "A person and dog crossing a city street"),
  ],
  female: [
    photo(
      "dog-companion-portrait",
      "A cheerful beagle looking at the camera with its tongue out",
    ),
    photo(
      "dog-at-home",
      "A person gently grooming a golden retriever at home",
    ),
    photo(
      "small-dog-portrait",
      "A small dog sitting calmly outdoors",
    ),
    photo("happy-dog-portrait", "A happy beagle smiling in a close-up portrait"),
    photo("adopted-dog", "A friendly dog resting in a welcoming home"),
    photo("dog-resting", "Several dogs gathered at an outdoor dog park"),
    photo("dog-sitting", "A calm dog sitting attentively for a portrait"),
    photo("woman-dog-leash", "A woman holding the leash of a brown dog outdoors"),
    photo("dog-beach-walk", "A dog walking beside its companion on a beach"),
    photo("black-dog-bandana", "A fluffy black dog wearing a bandana on a leash"),
    photo("dog-grassy-hills", "A dog walking with companions across grassy hills"),
    photo("dog-wooden-bridge", "Two people walking with a dog across a wooden bridge"),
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
    photo("sleeping-golden-puppy", "A golden retriever puppy sleeping on a wooden floor"),
    photo("german-shepherd-puppy-playing", "A German shepherd puppy running on green grass"),
    photo("golden-puppy-grass", "A light golden retriever puppy on a grassy field"),
  ],
  any: [
    playfulDogPhoto,
    photo(
      "dogs-playing",
      "Two friendly dogs playing together on a sunlit path",
    ),
    photo(
      "dog-with-friend",
      "A friendly dog sharing a playful moment with a companion",
    ),
    photo("puppy-outdoors", "A fluffy Chow Chow wearing white sunglasses indoors"),
    photo("puppy-portrait", "A small black-and-tan dog facing the camera"),
    photo(
      "dog-meeting-owner",
      "A joyful dog greeting its owner at home",
    ),
    photo("about-dog", "A friendly dog relaxing beside its owner at home"),
    photo("dog-in-field", "A large dog standing in an open grassy field"),
    photo("dog-outdoors", "A curious dog enjoying time outside in a garden"),
    photo("dogs-together", "A group of dogs gathered outdoors"),
    photo("cliff-dog-owner", "A woman and dog looking toward a forested mountain view"),
    photo("corgi-forest", "A happy corgi running through a green forest"),
    photo("mountain-trail-dog", "A fluffy dog sitting on a rocky mountain trail"),
    photo("dogs-beach-sunset", "A person and dogs silhouetted against a beach sunset"),
    photo("dogs-beach-water", "People walking dogs beside the water"),
    photo("dogs-icy-plain", "Two people walking dogs across a snowy open plain"),
    photo("family-dog-forest", "Two people and a dog walking along a forest path"),
    photo("person-walking-dogs-park", "A person walking two dogs through a grassy park"),
  ],
};

export const footerDogPhotos = [
  {
    ...photo(
      "cliff-dog-owner",
      "A woman and her dog looking over a forested mountain landscape",
    ),
    caption: "Fresh air and a trail-side view",
  },
  {
    ...photo(
      "family-dog-forest",
      "Two people and their dog walking together on a forest trail",
    ),
    caption: "A quiet walk among the trees",
  },
];

export const blogFeaturedPhotos: Record<string, DogPhoto> = {
  "how-to-choose-the-perfect-name-for-your-dog": photo(
    "dog-beach-walk",
    "A dog walking beside its companion on a beach",
  ),
  "how-to-name-a-puppy-a-step-by-step-guide": photo(
    "german-shepherd-puppy-playing",
    "A German shepherd puppy running on green grass",
  ),
  "best-names-for-small-dogs": photo(
    "corgi-forest",
    "A corgi running through a green forest",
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
    "dogs-playing",
    "Two dogs playing together outdoors",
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
    "Several dogs gathered at an outdoor dog park",
  ),
  "girl-dog-names-sweet-strong-and-stylish-ideas": photo(
    "woman-dog-leash",
    "A woman walking a brown dog outdoors",
  ),
  "boy-dog-names-strong-friendly-and-fun-ideas": photo(
    "golden-retriever-field",
    "A golden retriever standing in a green field",
  ),
  "puppy-names-for-your-first-week-together": photo(
    "sleeping-golden-puppy",
    "A golden retriever puppy sleeping on a wooden floor",
  ),
  "how-long-should-a-dog-name-be": photo(
    "german-shepherd-puppy-playing",
    "A German shepherd puppy running on green grass",
  ),
  "dog-names-that-are-easy-to-call-and-train-with": photo(
    "dogs-playing",
    "Two dogs responding to each other during outdoor play",
  ),
  "names-for-calm-dogs": photo(
    "dog-at-home",
    "A person gently grooming a golden retriever at home",
  ),
  "names-for-playful-and-energetic-dogs": photo(
    "corgi-forest",
    "A happy corgi running through a green forest",
  ),
  "names-for-brave-and-confident-dogs": photo(
    "brown-dog-cliff",
    "A short-coated brown dog standing on a rocky cliff",
  ),
  "names-for-smart-dogs": photo(
    "collie-wildflowers",
    "A border collie among wildflowers in a mountain meadow",
  ),
  "should-you-rename-an-adopted-dog": photo(
    "family-dog-forest",
    "A person walking with a dog on a forest path",
  ),
  "dog-naming-mistakes-to-avoid": photo(
    "dog-meeting-owner",
    "A joyful dog greeting a person at home",
  ),
};

export const blogSupplementalPhotos: Record<string, [DogPhoto, DogPhoto]> = {
  "how-to-choose-the-perfect-name-for-your-dog": [
    photo("dog-meeting-owner", "A joyful dog greeting its owner at home"),
    photo("family-dog-meadow", "Two women walking with a brown dog on a country road"),
  ],
  "how-to-name-a-puppy-a-step-by-step-guide": [
    photo("puppy-labrador", "A yellow Labrador puppy sitting and looking upward"),
    photo("puppy-smile", "A young Cavalier puppy resting its paws on a soft blanket"),
  ],
  "best-names-for-small-dogs": [
    photo("small-dog-portrait", "A small dog sitting calmly outdoors"),
    photo("dog-walking", "Two Corgis sitting together outdoors on grass"),
  ],
  "best-names-for-large-dogs": [
    photo("black-dog-mountain", "A woman sitting beside her black dog on a mountain"),
    photo("golden-retriever-field", "A golden retriever standing in a green field"),
  ],
  "cute-dog-names-and-how-to-pick-one": [
    photo("puppy-portrait", "A small black-and-tan dog facing the camera"),
    photo("dog-companion-portrait", "A cheerful beagle looking at the camera with its tongue out"),
  ],
  "funny-dog-names-that-still-work-at-the-park": [
    photo("dog-running-water", "A brown and white dog running through shallow water"),
    photo("dogs-beach-water", "People walking dogs beside the water"),
  ],
  "unique-dog-names-nobody-else-is-using": [
    photo("dogs-together", "A group of dogs gathered outdoors"),
    photo("dog-crosswalk", "A person and dog crossing a city street"),
  ],
  "classic-dog-names-that-never-go-out-of-style": [
    photo("dog-resting", "Several dogs gathered at an outdoor dog park"),
    photo("dog-portrait-natural", "A golden retriever puppy wearing a red collar indoors"),
  ],
  "food-inspired-dog-names": [
    photo("dog-at-home", "A person gently grooming a golden retriever at home"),
    photo("dog-outdoors", "A curious dog enjoying time outside in a garden"),
  ],
  "girl-dog-names-sweet-strong-and-stylish-ideas": [
    photo("collie-wildflowers", "A border collie among wildflowers in a mountain meadow"),
    photo("dog-grassy-hills", "A dog walking with companions across grassy hills"),
  ],
  "boy-dog-names-strong-friendly-and-fun-ideas": [
    photo("golden-retriever-smile", "A smiling golden retriever sitting outdoors with a flower"),
    photo("brown-dog-cliff", "A short-coated brown dog standing on a rocky cliff"),
  ],
  "puppy-names-for-your-first-week-together": [
    photo("dog-with-friend", "A friendly dog sharing a playful moment with a companion"),
    photo("adopted-dog", "A friendly dog resting in a welcoming home"),
  ],
  "how-long-should-a-dog-name-be": [
    photo("puppy-outdoors", "A fluffy Chow Chow wearing white sunglasses indoors"),
    photo("german-shepherd-puppy-playing", "A German shepherd puppy running on green grass"),
  ],
  "dog-names-that-are-easy-to-call-and-train-with": [
    photo("dogs-playing", "Two friendly dogs playing together on a sunlit path"),
    photo("person-walking-dogs-park", "A person walking two dogs through a grassy park"),
  ],
  "names-for-calm-dogs": [
    photo("dog-sitting", "A calm dog sitting attentively for a portrait"),
    photo("dog-wooden-bridge", "Two people walking with a dog across a wooden bridge"),
  ],
  "names-for-playful-and-energetic-dogs": [
    playfulDogPhoto,
    photo("dog-running-water", "A brown and white dog running through shallow water"),
  ],
  "names-for-brave-and-confident-dogs": [
    photo("mountain-trail-dog", "A fluffy dog sitting on a rocky mountain trail"),
    photo("black-dog-bandana", "A fluffy black dog wearing a bandana on a leash"),
  ],
  "names-for-smart-dogs": [
    photo("golden-retriever-field", "A golden retriever standing in a green field"),
    photo("dogs-with-scarves", "Two dogs wearing blue and white scarves"),
  ],
  "should-you-rename-an-adopted-dog": [
    photo("family-dog-forest", "Two people and a dog walking along a forest path"),
    photo("dog-beach-walk", "A dog walking beside its companion on a beach"),
  ],
  "dog-naming-mistakes-to-avoid": [
    photo("dog-resting", "Several dogs gathered at an outdoor dog park"),
    photo("dogs-icy-plain", "Two people walking dogs across a snowy open plain"),
  ],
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
  {
    ...photo(
      "collie-wildflowers",
      "Sage the Border Collie among wildflowers in a mountain meadow",
    ),
    name: "Sage",
    breed: "Border Collie",
  },
  {
    ...photo(
      "corgi-forest",
      "Milo the Corgi running through a green forest",
    ),
    name: "Milo",
    breed: "Corgi",
  },
  {
    ...photo(
      "german-shepherd-puppy-playing",
      "Hazel the German shepherd puppy running on green grass",
    ),
    name: "Hazel",
    breed: "German Shepherd puppy",
  },
  {
    ...photo(
      "black-dog-bandana",
      "Clover the mixed-breed dog wearing a bandana on a leash",
    ),
    name: "Clover",
    breed: "Mixed-breed dog",
  },
  {
    ...photo(
      "dog-wooden-bridge",
      "River the mixed-breed dog walking across a wooden bridge",
    ),
    name: "River",
    breed: "Mixed-breed dog",
  },
  {
    ...photo(
      "dog-beach-walk",
      "Rusty the mixed-breed dog walking with a companion on a beach",
    ),
    name: "Rusty",
    breed: "Mixed-breed dog",
  },
  {
    ...photo(
      "dogs-with-scarves",
      "Poppy and Scout the dogs wearing blue and white scarves",
    ),
    name: "Poppy & Scout",
    breed: "Mixed-breed dogs",
  },
];
