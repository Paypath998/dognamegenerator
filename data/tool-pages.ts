import type { FaqItem } from "@/lib/schema";
import {
  filterNames,
  type GeneratorFilters,
} from "@/lib/name-generator";
import type { DogName } from "@/lib/name-database";

export type ToolIllustrationKind =
  | "choice"
  | "sound"
  | "filter"
  | "favorite"
  | "routine"
  | "meaning"
  | "variety"
  | "reroll";

export type ToolPageDefinition = {
  key: string;
  href: string;
  heading: string;
  seoTitle: string;
  metaDescription: string;
  heroDescription: string;
  initialFilters: GeneratorFilters;
  updatedLabel: string;
  overviewHeading: string;
  overview: string[];
  benefits: Array<{
    title: string;
    description: string;
    illustration: ToolIllustrationKind;
    alt: string;
  }>;
  howToIntro: string;
  steps: Array<{ name: string; text: string }>;
  method: string[];
  examplesHeading: string;
  examplesIntro: string;
  exampleFilters: GeneratorFilters;
  unisexExamplesOnly?: boolean;
  accuracy: string[];
  relationships: string[];
  companionIdeas?: string;
  useCases: Array<{ title: string; description: string }>;
  privacy: string[];
  contact: string;
  faqs: FaqItem[];
};

const updatedLabel = "Updated 23 December 2026";

export const puppyToolPage: ToolPageDefinition = {
  key: "puppy",
  href: "/puppy-name-generator",
  heading: "Puppy Name Generator",
  seoTitle: "Puppy Name Generator for New Companions",
  metaDescription:
    "Use the puppy name generator to explore gentle, playful, and easy-to-call ideas. Filter by size, personality, or style, then save favorites as you decide.",
  heroDescription:
    "A puppy name generator gives you names tagged for puppies and any age, filtered by size, personality, and style, so you can shortlist before your puppy settles in.",
  initialFilters: { quickFilter: "puppy" },
  updatedLabel,
  overviewHeading: "What the puppy name generator offers",
  overview: [
    "This puppy name generator brings puppy-stage ideas into one simple place. It starts with the Puppy filter, then lets you refine suggestions by size, personality, and style. Each result includes a short style note, a life-stage tag, and other details from the local name list, so you can compare choices rather than rely on a name alone.",
    "It is for people preparing for a new puppy, welcoming one home, or helping a family agree on a name. The tool does not decide what a puppy will become or promise how quickly a name will be learned. It offers a starting list; you choose what suits the individual dog and your household.",
  ],
  benefits: [
    {
      title: "Start with puppy-stage ideas",
      description:
        "The Puppy quick filter is selected when the page opens. It narrows suggestions to puppy-tagged names and names marked for any age.",
      illustration: "choice",
      alt: "Illustration of a puppy name card ready to be chosen",
    },
    {
      title: "Compare more than spelling",
      description:
        "Each result shows a short style note, personality notes, size, gender, and life stage to help you think about how a name feels.",
      illustration: "meaning",
      alt: "Illustration of a name card with style note and detail marks",
    },
    {
      title: "Try a different direction",
      description:
        "Use the advanced controls to explore a size, personality, or name style without leaving the puppy page.",
      illustration: "filter",
      alt: "Illustration of three simple name-filter controls",
    },
    {
      title: "Keep a short list",
      description:
        "Save a promising name to browser favorites, copy an individual result, or copy and share the saved list.",
      illustration: "favorite",
      alt: "Illustration of a saved puppy name with a heart",
    },
  ],
  howToIntro:
    "Use the puppy name generator as a small decision aid: begin with the preset, adjust only what matters, and compare the names out loud.",
  steps: [
    {
      name: "Review the puppy filter",
      text: "Puppy is selected at the start. Leave it in place for puppy-stage suggestions, or choose another quick filter if you want to compare a wider set.",
    },
    {
      name: "Add a useful preference",
      text: "Open Advanced filters to choose a size, personality, or style. Treat these as browsing clues, not predictions about a puppy's adult traits.",
    },
    {
      name: "Generate and read the details",
      text: "Choose Generate Names to see six results. Read each style note and tag, then say the names in a relaxed voice to hear how they fit your routine.",
    },
    {
      name: "Save or reroll",
      text: "Use a heart to keep a candidate, copy one name for someone else to review, or regenerate six more from the current filter combination.",
    },
  ],
  method: [
    "A useful puppy name is easy for the household to say consistently and distinct from words you use often. Listen for a clear beginning and ending, and consider whether the name is comfortable to call indoors, outdoors, and during calm practice. A name does not need to follow a trend or a strict syllable rule.",
    "Try a name in ordinary phrases instead of judging it only on a screen. Say it with a cheerful greeting, a quiet cue, and a neutral tone. If it blends into a family member's name or a familiar command, choose a different candidate. The generator can suggest options, but your voice and daily setting are the final test.",
  ],
  examplesHeading: "Puppy name examples from the database",
  examplesIntro:
    "These puppy-filter examples come from the same local records used by the generator. Their short style notes describe the list entry; they are prompts for discussion, not claims about a puppy's personality.",
  exampleFilters: { quickFilter: "puppy" },
  accuracy: [
    "The Puppy filter includes entries tagged puppy and entries tagged for any age. It does not claim that a name is scientifically better for a young dog, and the size and personality labels describe how the database categorizes names, not an assessment of an animal.",
    "You can refine the list with size, personality, or style. A result must match each selected advanced preference, while unselected preferences stay open. If a name feels suitable even when its tag differs from your first impression, trust your own judgment and try another filter combination.",
  ],
  relationships: [
    "Puppy naming often overlaps with other kinds of dog-name browsing. If you have not decided whether you want a traditional, humorous, or broadly usable choice, compare the puppy results with the general dog name generator. Its filters start open, so you can explore the full range without changing this page's purpose.",
    "A household choosing a particular tone can also browse the male or female dog name generator, or use the random dog name generator for an unexpected batch. These pages share the same local data and controls, but each starts from a different naming angle. Keep the puppy's comfort and the household's preference ahead of a label.",
  ],
  useCases: [
    {
      title: "Preparing before a puppy arrives",
      description:
        "Make a small candidate list before meeting your puppy. Once you know the dog's appearance and daily personality, revisit the list and decide whether any names still feel natural.",
    },
    {
      title: "Choosing with family",
      description:
        "Generate a shared set, read the style notes together, and save only names everyone can comfortably say. A visible favorite list gives the discussion a clear place to continue.",
    },
    {
      title: "Naming a newly adopted puppy",
      description:
        "Use the results as fresh possibilities if the puppy arrives without a settled name. Take time to find a sound that works for your home instead of feeling pressure to pick immediately.",
    },
    {
      title: "Comparing a litter's names",
      description:
        "If you are helping name several puppies, look for distinct sounds between each candidate. This page can start the search, while the final choices should remain easy to tell apart.",
    },
  ],
  privacy: [
    "The generator filters a bundled name list in your browser. You do not need to create an account or submit your puppy's details to receive suggestions.",
    "Favorite names and the sound preference are stored in local browser storage on this device. They are not sent as a naming profile to a server. Clearing browser storage removes those saved preferences.",
  ],
  contact:
    "If you have a question about this puppy naming page or want to suggest a correction, contact supportwebmaster899@gmail.com. Writers can review the Write for Us page for submission guidance.",
  faqs: [
    {
      question: "What does the Puppy filter include?",
      answer:
        "It includes names marked for the puppy life stage and names marked for any age. The label is a database category, not a training guarantee.",
    },
    {
      question: "When should I settle on a puppy's name?",
      answer:
        "Choose at a pace that feels comfortable for your household. You can make a short list first, then decide after you have spent time with the puppy.",
    },
    {
      question: "How can I introduce a chosen name?",
      answer:
        "Use the name in a calm, positive voice during ordinary interactions. Pair it with attention or a reward when appropriate, and keep the sound consistent.",
    },
    {
      question: "Can I rename a puppy?",
      answer:
        "You can choose a new name for a puppy. Use the new sound consistently and give the puppy time to associate it with attention and everyday routines.",
    },
    {
      question: "Can I filter puppy names by size or personality?",
      answer:
        "Yes. Open Advanced filters and choose size, personality, or style. The labels describe the database entries and should not be treated as predictions about the dog.",
    },
    {
      question: "Are the name style notes formal etymologies?",
      answer:
        "The result style notes are short descriptions written for this name list. They are helpful prompts, not scholarly or linguistic claims about every name's origin.",
    },
  ],
};

export const petToolPage: ToolPageDefinition = {
  key: "pet",
  href: "/pet-name-generator",
  heading: "Pet Name Generator",
  seoTitle: "Pet Name Generator for Dogs and Other Pets",
  metaDescription:
    "Try the pet name generator for dog-first ideas and inspiration for cats and small pets. Filter name ideas, compare style notes, and save favorites in your browser.",
  heroDescription:
    "A pet name generator browses the same dog-name database with open filters, useful when you want flexible ideas for a dog or another companion.",
  initialFilters: { quickFilter: "any" },
  updatedLabel,
  overviewHeading: "How the pet name generator works",
  overview: [
    "This pet name generator is dog-first: its interactive results come from the site's local dog-name database. It starts with the Any quick filter, so you can explore names across genders and life stages before narrowing the list by size, personality, or style.",
    "A separate section offers prompts and examples for cats and small pets. Those are inspiration only: the filters do not identify species or claim that a dog-tagged name is species-specific. Use the prompts, then choose what suits the animal and household.",
  ],
  benefits: [
    {
      title: "Begin with dog names",
      description:
        "The generator opens with Any selected and searches the bundled dog-name list, keeping the interactive tool's scope clear.",
      illustration: "choice",
      alt: "Illustration of a pet name card with a dog paw",
    },
    {
      title: "See the name context",
      description:
        "Results include short style notes and descriptive tags so you can compare the character of each name, not just its letters.",
      illustration: "meaning",
      alt: "Illustration of a pet name and its short style note",
    },
    {
      title: "Browse other-pet prompts",
      description:
        "A separate section suggests ways to adapt short, clear names for cats and small pets without mislabeling the dog filters.",
      illustration: "variety",
      alt: "Illustration showing a dog, cat, and small companion",
    },
    {
      title: "Save ideas locally",
      description:
        "Keep favorite options in this browser, copy an individual name, or share a list when you are ready to compare.",
      illustration: "favorite",
      alt: "Illustration of several pet names collected beside a heart",
    },
  ],
  howToIntro:
    "Start with the dog generator if you want a ready-made list. For another kind of pet, use the separate prompts as a checklist and adapt the examples to your animal.",
  steps: [
    {
      name: "Choose the right starting point",
      text: "The Any quick filter is selected by default. Keep it broad for mixed dog-name ideas, or choose Male, Female, or Puppy when that distinction helps.",
    },
    {
      name: "Narrow dog suggestions if useful",
      text: "Open Advanced filters to select a size, personality, or style. These controls filter dog-name records; they do not switch the tool to a cat or small-pet database.",
    },
    {
      name: "Compare the results with your pet",
      text: "Generate six names, read each short style note, and consider how the sound fits your pet's household, routines, and the people who will use it.",
    },
    {
      name: "Save, copy, or explore the other-pet section",
      text: "Save promising dog names in the favorites panel. If naming a cat or small pet, use the dedicated ideas section as inspiration rather than assuming the tool's tags apply.",
    },
  ],
  method: [
    "A name used around several animals should be easy to distinguish when spoken. Say each candidate and listen for similar openings or endings. Names that sound alike may make household communication less clear when several pets share a routine.",
    "For a cat or small pet, think about where the name will be used. A short name may be convenient, while a longer formal choice can work with a familiar nickname. There is no species-specific formula here; let the animal and household guide the decision.",
  ],
  examplesHeading: "Pet name examples for a broad search",
  examplesIntro:
    "These examples are unisex entries from the dog-name list, shown as broad pet-name prompts. The labels and style notes belong to the database record and do not imply a species-specific result.",
  exampleFilters: { quickFilter: "any" },
  unisexExamplesOnly: true,
  accuracy: [
    "The interactive results use the dog-name database. Any leaves gender and life stage open; size, personality, and style options narrow those records. There is no animal-species selector.",
    "The cat and small-pet examples are editorial prompts, not another generator. Result tags describe the dog-name record, while the wider advice can help you consider another companion.",
  ],
  relationships: [
    "For a dog, the puppy, male, female, and random generator pages offer more focused starting points. Choose the puppy page for puppy-stage candidates, a gender page for that filter, or the random page for its playful preset.",
    "When naming several pets, compare their sounds as a set. A name can be appealing alone yet difficult to distinguish from another pet's name or a common household word. The people sharing the home can judge what works best.",
  ],
  companionIdeas:
    "For a cat or small pet, look for a name that feels natural in the animal's daily setting. A short, distinct sound can be convenient, but preference matters more than following a rule. The names below are unisex database examples offered only as inspiration for another companion.",
  useCases: [
    {
      title: "Naming a dog",
      description:
        "Use the generator as intended: browse dog names, apply any helpful filters, and save a few results before making a decision with the household.",
    },
    {
      title: "Welcoming a cat",
      description:
        "Use the cat prompts to think about sound, household use, and personality. Treat the displayed name examples as ideas rather than cat-specific recommendations.",
    },
    {
      title: "Choosing for a small pet",
      description:
        "For a rabbit, bird, or other small companion, consider whether the name is distinct from other pets and comfortable for everyone to say.",
    },
    {
      title: "Naming pets as a group",
      description:
        "Read each candidate beside the other animals' names. Choose a set that feels clear when called separately and does not create confusion in your own routines.",
    },
  ],
  privacy: [
    "Dog-name filtering happens in the browser from the local database. No pet profile, species choice, or account is required to generate the suggestions.",
    "Favorites and the sound preference stay in local browser storage on the device. They are not sent to a server as a list of your pets. Clearing browser storage removes the saved preferences.",
  ],
  contact:
    "For a question about the pet naming page, contact supportwebmaster899@gmail.com. Suggestions for future editorial topics can be sent using the contact details on the Write for Us page.",
  faqs: [
    {
      question: "Is the interactive generator for cats too?",
      answer:
        "The interactive results come from the dog-name database. This page includes separate cat and small-pet naming prompts, but the filters do not select an animal species.",
    },
    {
      question: "Can I use a dog-name result for another pet?",
      answer:
        "You can choose any name you like for your companion. The result tags describe the dog-name record, so use them as context rather than species-specific guidance.",
    },
    {
      question: "How do I name two pets in the same home?",
      answer:
        "Say the names separately and together. Look for clear differences in their sounds and consider how each name fits the household's usual words and routines.",
    },
    {
      question: "What does Any mean in the generator?",
      answer:
        "Any leaves gender and life stage open in the dog-name filter. You can still narrow suggestions with the size, personality, and style controls.",
    },
    {
      question: "Can I keep a list while my family decides?",
      answer:
        "Yes. Save names with the heart button. Favorites remain in this browser and can be copied or shared from the saved list.",
    },
    {
      question: "Does the tool store information about my pet?",
      answer:
        "The tool does not ask for a pet profile. Favorite names and the sound setting are stored locally in the browser; name choices are not saved to a server.",
    },
  ],
};

export const randomToolPage: ToolPageDefinition = {
  key: "random",
  href: "/random-dog-name-generator",
  heading: "Random Dog Name Generator",
  seoTitle: "Random Dog Name Generator for Playful Ideas",
  metaDescription:
    "Use the random dog name generator to discover playful, funny ideas in six-name batches. Adjust style and other filters, save favorites, or reroll for more.",
  heroDescription:
    "A random dog name generator shows six surprise names at a time; reroll for fresh batches, then narrow by size, personality, or style.",
  initialFilters: { quickFilter: "any", style: "funny" },
  updatedLabel,
  overviewHeading: "What the random dog name generator does",
  overview: [
    "This random dog name generator offers a quick way to discover a name you might not have searched for directly. It starts with Any and the Funny style filter, then selects six results from names that match the active preferences. Generate another batch to keep browsing without manually building a list first.",
    "The results come from a fixed local database, so random means a fresh selection from eligible records, not an unlimited source or a prediction about which name is best. You can change the style, size, or personality filters whenever you want a different direction. Save a surprising favorite or reroll when the current batch does not feel right.",
  ],
  benefits: [
    {
      title: "Start with a surprise",
      description:
        "Any leaves gender and life stage open, while Funny is preset as the starting style for light, unexpected suggestions.",
      illustration: "reroll",
      alt: "Illustration of a shuffled dog-name card",
    },
    {
      title: "Reroll in one action",
      description:
        "Regenerate 6 more replaces the current results with a new eligible set, without asking you to type a search.",
      illustration: "sound",
      alt: "Illustration of a new name card appearing",
    },
    {
      title: "Guide the randomness",
      description:
        "Change advanced filters to reduce the pool to a size, personality, or style that better fits your search.",
      illustration: "filter",
      alt: "Illustration of a random name list with filter controls",
    },
    {
      title: "Keep a lucky result",
      description:
        "Save a name with its heart or copy it to compare later. The surprise does not disappear from your saved list.",
      illustration: "favorite",
      alt: "Illustration of a favorite name with a small heart",
    },
  ],
  howToIntro:
    "The surprise mode is deliberately simple. Start with the preset, see what the database returns, then keep, reroll, or refine the search.",
  steps: [
    {
      name: "Check the preset style",
      text: "Any and Funny are selected when the page opens. Keep them for a broad, humorous batch or change the style before generating.",
    },
    {
      name: "Add or remove constraints",
      text: "Open Advanced filters to choose size, personality, or another style. Fewer constraints usually leave more eligible records to sample from.",
    },
    {
      name: "Generate a batch",
      text: "Choose Generate Names to see six eligible results. Each card includes a style note and tags so a surprising name still has useful context.",
    },
    {
      name: "Reroll or save",
      text: "Choose Regenerate 6 more for another selection, or save a favorite before moving on. The tool avoids previous names for the active filters until the pool runs out.",
    },
  ],
  method: [
    "Random selection is useful when you want options without choosing a theme first. Here, the current filters define the eligible pool and the generator samples a batch from that pool. The tool does not score a name for quality, and a result appearing first does not mean it is more popular or more suitable.",
    "For a fair comparison, keep the same filters while you reroll. If you change a filter, the eligible set changes too, so treat the next batch as a new search. The Funny preset narrows the initial style; choose Cute, Unique, Classic, or Food-inspired in Advanced filters if another tone suits you better.",
  ],
  examplesHeading: "Random dog name examples",
  examplesIntro:
    "The examples below are funny-style records from the same database used by the random tool. Their appearance in this table is for illustration; the generator's later batches are sampled at run time.",
  exampleFilters: { quickFilter: "any", style: "funny" },
  accuracy: [
    "The generator samples only from records that match the selected quick and advanced filters. It can repeat a name after the filtered pool has been used, but it avoids names already shown during the active filter run until that point. Reloading the page starts a new run.",
    "The Funny style label is a browsing category, not a guarantee that every person will find the name humorous. Humor is personal, and the style note shown on a card is a short database description. If the style feels wrong, switch it or use Any style and let the next results surprise you.",
  ],
  relationships: [
    "For a more focused search, compare the random page with the general dog name generator, which begins without the funny-style preset. The male, female, and puppy pages offer their own quick-filter starting points while retaining the same core generation behavior.",
    "A random choice can also be the first stage of a deliberate decision. Save several candidates, then compare their sound, style, and fit in your daily routine. The first result is only an option; you remain in control of which name, if any, you choose.",
  ],
  useCases: [
    {
      title: "Breaking a naming deadlock",
      description:
        "If everyone has run out of ideas, generate a fresh batch and use it to restart the conversation. Keep the names that prompt a positive reaction.",
    },
    {
      title: "Looking for a humorous direction",
      description:
        "The Funny preset provides a playful starting pool. Review each style note and decide whether the joke feels comfortable to use in everyday life.",
    },
    {
      title: "Finding a name outside your shortlist",
      description:
        "A random batch may introduce a sound or style you had not considered. Save it if it stands out, even if you later choose a different option.",
    },
    {
      title: "Playing a family naming game",
      description:
        "Take turns generating a batch and saving favorites. Keep the activity light and let each person explain which names they would actually use.",
    },
  ],
  privacy: [
    "Random selection runs in the browser using the bundled name database. The tool does not send a search profile or require an account.",
    "Saved names and the sound preference are held in browser storage on this device. They are not stored as a server-side list, and clearing browser storage removes them.",
  ],
  contact:
    "Questions or corrections about the random name tool can be sent to supportwebmaster899@gmail.com. Writers interested in an original naming article can use the Write for Us page.",
  faqs: [
    {
      question: "How does the random dog name generator choose results?",
      answer:
        "It samples names from the local database that match your active filters. The result order is random and does not represent a popularity ranking.",
    },
    {
      question: "Are funny names selected by default?",
      answer:
        "Yes. The Funny style is preset when this page opens. You can change it in Advanced filters or choose another style before generating.",
    },
    {
      question: "Can I limit random results by size or personality?",
      answer:
        "Yes. Use the advanced controls for size, personality, and style. The generator only samples records that match the selected combination.",
    },
    {
      question: "Can a name appear again after I reroll?",
      answer:
        "The tool avoids names already shown while the current filtered pool still has unused names. A name may repeat after that eligible pool is exhausted or after a page reload.",
    },
    {
      question: "How many names appear in a batch?",
      answer:
        "The generator displays six names per click. Use Regenerate 6 more to see a new eligible batch.",
    },
    {
      question: "Can I save a random name for later?",
      answer:
        "Yes. Select the heart on a result card to save it in this browser. You can copy a name or copy and share the favorites list.",
    },
  ],
};

export const maleToolPage: ToolPageDefinition = {
  key: "male",
  href: "/male-dog-name-generator",
  heading: "Male Dog Name Generator",
  seoTitle: "Male Dog Name Generator: Ideas and Style Notes",
  metaDescription:
    "Browse male dog names with style notes, from classic, strong, and tough-sounding ideas to playful picks. Filter by size, personality, or style and save favorites.",
  heroDescription:
    "A male dog name generator returns only names marked male, filtered by size, personality, and style, with a short style note on every result.",
  initialFilters: { quickFilter: "male" },
  updatedLabel,
  overviewHeading: "How the male dog name generator helps",
  overview: [
    "This male dog name generator starts with the Male filter selected and returns only database entries marked male. Each result includes a short style note and descriptive tags, giving you context as you compare classic, strong, tough-sounding, playful, or understated choices. Unisex and female entries are available when you choose Any.",
    "The page is for anyone choosing a name for a male dog, whether you already have a tone in mind or are still exploring. The filter does not decide what a dog should be called, and a name's category does not define the animal's character. Use the results as a practical shortlist and select a name that feels right to say every day.",
  ],
  benefits: [
    {
      title: "Start with the male filter",
      description:
        "Male is selected on arrival and returns only entries marked male. Choose Any when you want to include unisex names.",
      illustration: "choice",
      alt: "Illustration of a male dog name card",
    },
    {
      title: "Compare name style notes",
      description:
        "Short descriptions appear with each result. Read them as prompts for a name's feel rather than formal claims about its history.",
      illustration: "meaning",
      alt: "Illustration of a name style note beside a dog tag",
    },
    {
      title: "Explore a tone or fit",
      description:
        "Use style, size, and personality filters to find another direction without losing the male-dog starting point.",
      illustration: "filter",
      alt: "Illustration of male dog name filters",
    },
    {
      title: "Save the contenders",
      description:
        "Mark candidates with a heart, copy individual names, or collect a list to review with the people in your household.",
      illustration: "favorite",
      alt: "Illustration of a short list of saved male dog names",
    },
  ],
  howToIntro:
    "A useful shortlist balances the impression of a name with how easily it fits into your normal routines. Use the filters to browse, then make the final call yourself.",
  steps: [
    {
      name: "Start with male suggestions",
      text: "The Male quick filter is preselected and returns only male records. Choose Any to browse male, female, and unisex entries together.",
    },
    {
      name: "Choose a style or quality",
      text: "Open Advanced filters to select a style, size, or personality tag. You can leave any control on Any when you do not want that constraint.",
    },
    {
      name: "Read, say, and compare",
      text: "Generate six results, read their style notes, and say each name in a normal voice. Consider clarity, comfort, and whether it sounds distinct at home.",
    },
    {
      name: "Keep or replace the batch",
      text: "Save a name with its heart or copy it. Regenerate 6 more when you want fresh suggestions from the same male-focused filters.",
    },
  ],
  method: [
    "A strong-sounding name does not have to be long or severe. It may come from a crisp consonant, a steady rhythm, a familiar personal name, or a meaning that matters to you. Try more than one tone, since the sound that looks bold in writing may feel different when spoken naturally.",
    "Think about the name in both relaxed and active moments. It should be comfortable for everyone who will use it and distinct from common cues in your home. A short name can be practical, but no single sound pattern guarantees a dog's response. Your consistency and the surrounding routine matter more than a label such as classic or tough.",
  ],
  examplesHeading: "Male dog names with style notes",
  examplesIntro:
    "These examples match the Male quick filter and contain only records marked male. The style-note column repeats the database description so the page's examples stay consistent with the generator.",
  exampleFilters: { quickFilter: "male" },
  accuracy: [
    "The Male quick filter returns only records marked male. It excludes female and unisex records; choose Any to include all three gender labels. Life stage is open unless you select Puppy or adjust another preference.",
    "Style and personality tags are categories assigned to the name records, not measurements of a dog's behavior. A strong or classic impression is also subjective. Use the tags to explore and rely on your own experience when judging whether a name suits your dog.",
  ],
  relationships: [
    "For a broader search, use the homepage dog name generator with Any selected. The female and puppy pages offer different presets, while the random page starts with its Funny style selection for a more playful browse.",
    "You can compare names by sound rather than by gender label. To consider unisex choices, switch to Any; the Male filter stays limited to male records. Save a small set and say each candidate alongside your family name, common cues, and the names of other pets.",
  ],
  useCases: [
    {
      title: "Naming a new male puppy",
      description:
        "Use the male preset to begin, then switch to Puppy if life-stage ideas matter more. Compare the sound with names the household already uses.",
    },
    {
      title: "Choosing a name for an adult dog",
      description:
        "Browse the same male list for an adopted or rehomed adult dog. Choose a candidate that feels natural for the dog's new routine and your own voice.",
    },
    {
      title: "Finding a classic or bold tone",
      description:
        "Try the Classic style or another filter to explore a different character. Tags can organize the list, but your own sense of tone is decisive.",
    },
    {
      title: "Comparing family favorites",
      description:
        "Save separate candidates and share the list. Ask each person to consider pronunciation, comfort, and how the name sounds when called calmly.",
    },
  ],
  privacy: [
    "The male filter works locally against the bundled name database. You do not need to enter your dog's details or create an account to see suggestions.",
    "Favorite names and the sound setting remain in this browser's local storage. The tool does not transmit a server-side profile of your dog or saved names.",
  ],
  contact:
    "For questions about the male dog naming page, email supportwebmaster899@gmail.com. The Write for Us page explains how to propose an original article for the site.",
  faqs: [
    {
      question: "Which gender labels appear with the Male filter?",
      answer:
        "The Male filter returns only names marked male. Female and unisex records are excluded; choose Any when you want to browse all gender labels together.",
    },
    {
      question: "How can I find a strong-sounding male dog name?",
      answer:
        "Try the results aloud and notice which names feel clear and comfortable in your voice. The database offers style categories, but strength is a personal impression.",
    },
    {
      question: "Can I find classic male dog names?",
      answer:
        "Yes. Open Advanced filters and choose Classic under Style. You can combine that with the male preset and other available preferences.",
    },
    {
      question: "Can a small dog have a bold name?",
      answer:
        "Of course. Size labels only filter name records; they do not set a rule for what a dog should be called. Choose a name you enjoy using.",
    },
    {
      question: "Are the style notes historical definitions?",
      answer:
        "Style notes are short descriptions attached to this database's records. Treat them as context and inspiration, not a formal etymological source.",
    },
    {
      question: "Can I compare male names with other styles?",
      answer:
        "Yes. Adjust the advanced filters or visit the general, puppy, female, or random name generator pages for a different starting point.",
    },
  ],
};

export const femaleToolPage: ToolPageDefinition = {
  key: "female",
  href: "/female-dog-name-generator",
  heading: "Female Dog Name Generator",
  seoTitle: "Female Dog Name Generator: Ideas and Style Notes",
  metaDescription:
    "Explore female dog names with style notes, from sweet, elegant, or sassy choices to bold, playful ideas. Filter by size, personality, or style and save favorites.",
  heroDescription:
    "A female dog name generator returns only names marked female, filtered by size, personality, and style, with a short style note on every result.",
  initialFilters: { quickFilter: "female" },
  updatedLabel,
  overviewHeading: "How the female dog name generator helps",
  overview: [
    "This female dog name generator opens with the Female filter selected and returns only database entries marked female. You can browse sweet, elegant, sassy, or playful-sounding ideas, then use size, personality, or style to narrow the results to a more useful shortlist. Unisex and male entries are available when you choose Any.",
    "Each card includes a short style note and descriptive tags, but the labels do not determine a dog's personality. The page is for people choosing a name for a female dog and wanting ideas with context. Read the names, say them in your own voice, and save only the ones that feel comfortable for the dog and the household.",
  ],
  benefits: [
    {
      title: "Begin with female names",
      description:
        "The Female quick filter is already selected and returns only female entries. Choose Any to include unisex names.",
      illustration: "choice",
      alt: "Illustration of a female dog name card",
    },
    {
      title: "See a short style note",
      description:
        "Every result includes a concise database description to give each name context while you compare the sound and spelling.",
      illustration: "meaning",
      alt: "Illustration of a female name with its description",
    },
    {
      title: "Explore a different feel",
      description:
        "The advanced filters let you browse by style, size, or personality while keeping the female-name search active.",
      illustration: "filter",
      alt: "Illustration of female dog name filter choices",
    },
    {
      title: "Keep favorites together",
      description:
        "Save a candidate with a heart, copy a result, or share the collected list with another person helping you choose.",
      illustration: "favorite",
      alt: "Illustration of favorite female dog names gathered together",
    },
  ],
  howToIntro:
    "Use the female preset to create a starting shortlist, then judge each name by sound and personal meaning rather than by category alone.",
  steps: [
    {
      name: "Start with the female preset",
      text: "Female is selected at the beginning and returns only female records. Choose Any to browse female, male, and unisex entries together.",
    },
    {
      name: "Set a helpful preference",
      text: "Open Advanced filters and choose a size, personality, or style. Leave any option at Any if you want to keep those records in the pool.",
    },
    {
      name: "Review the batch",
      text: "Generate six results and read each short style note. Say the names aloud in both a quiet and an upbeat voice to see how they feel in use.",
    },
    {
      name: "Save and compare",
      text: "Use a heart to keep a favorite, copy a name for a family discussion, or regenerate six more while the current filters stay selected.",
    },
  ],
  method: [
    "A name's feel is personal. Some people look for a soft ending or a melodic rhythm; others prefer a crisp, confident, or sassy sound, or a name with a connection to a person, place, or memory. Try more than one style and do not assume that a female dog must have a traditionally feminine name.",
    "Consider how the choice fits ordinary life. It should be pleasant for the household to say, clear enough to distinguish from common cues, and comfortable in public settings. The examples and style notes can help you explore, but they cannot predict how a dog will respond or what a family will prefer over time.",
  ],
  examplesHeading: "Female dog names with style notes",
  examplesIntro:
    "These examples match the Female quick filter and contain only records marked female. Style notes are reproduced from the local database as brief descriptive prompts.",
  exampleFilters: { quickFilter: "female" },
  accuracy: [
    "The Female filter returns only records marked female. It excludes male and unisex records; choose Any to include all three gender labels. The life-stage pool stays open unless you select Puppy or add other preferences.",
    "Descriptions such as sweet, elegant, or sassy refer to naming styles and impressions, not a dog's traits. The personality tags are database categories, not a behavior test. Use them to sort possibilities, then choose based on your own connection to the name.",
  ],
  relationships: [
    "For an open-ended browse, compare the female results with the main dog name generator. The puppy page is useful when life-stage names are the priority, while the male page begins with a different gender filter and the random page starts with a funny style.",
    "A unisex choice can work just as well as a traditionally gendered name. Switch to Any to compare unisex names; the Female filter remains limited to female records. Save the names that feel right instead of treating the filter label as a rule.",
  ],
  useCases: [
    {
      title: "Naming a female puppy",
      description:
        "Begin with Female, then switch to Puppy when you want names tagged for that life stage. Compare sounds that the household can use consistently.",
    },
    {
      title: "Choosing for an adopted dog",
      description:
        "Use the list to discover a fresh option for an adult dog. You can take time to see whether a new name feels natural during ordinary routines.",
    },
    {
      title: "Looking for a softer or bolder tone",
      description:
        "Use the style and personality filters to explore different impressions, then decide whether the result suits your taste rather than a stereotype.",
    },
    {
      title: "Making a shared shortlist",
      description:
        "Save a few candidates and compare them with family or housemates. Discuss sound, spelling, and how each name fits the dog you know.",
    },
  ],
  privacy: [
    "The female-name filter runs locally in the browser against the bundled name data. The generator does not ask for identifying details about you or your dog.",
    "Favorites and the sound preference are stored in local browser storage on the device. They are not sent to a server as a profile or naming history.",
  ],
  contact:
    "Questions or corrections about the female dog name generator can be sent to supportwebmaster899@gmail.com. See Write for Us for details about original guest contributions.",
  faqs: [
    {
      question: "Which gender labels appear with the Female filter?",
      answer:
        "The Female filter returns only names marked female. Male and unisex records are excluded; choose Any when you want to browse all gender labels together.",
    },
    {
      question: "How do I choose between sweet and bold names?",
      answer:
        "Try the names aloud and decide which sound you enjoy using. Style tags can suggest a direction, but the final impression is personal.",
    },
    {
      question: "Can I find classic female dog names?",
      answer:
        "Yes. Open Advanced filters and choose Classic in the Style menu while leaving the Female quick filter selected.",
    },
    {
      question: "Can I use a traditionally male name for a female dog?",
      answer:
        "You can choose any name you like. If you want to explore beyond this page's preset, switch to Any or browse the main generator.",
    },
    {
      question: "Are the style notes formal name origins?",
      answer:
        "The style notes are concise descriptions from the local name database. They are intended as prompts and are not formal etymological research.",
    },
    {
      question: "Can I save several names before deciding?",
      answer:
        "Yes. Save candidates with the heart button, then copy or share the favorites list when you are ready to compare it with someone else.",
    },
  ],
};

export const toolPages = [
  puppyToolPage,
  petToolPage,
  randomToolPage,
  maleToolPage,
  femaleToolPage,
] as const;

export function getToolExamples(page: ToolPageDefinition): DogName[] {
  const matches = filterNames(page.exampleFilters);
  const examples = page.unisexExamplesOnly
    ? matches.filter((name) => name.gender === "unisex")
    : matches;

  if (examples.length < 8) {
    throw new Error(
      `The ${page.key} page needs at least eight matching example names.`,
    );
  }

  // Balance example tables across genders where the page is not
  // gender-specific, so puppy/random tables are not all-male.
  const genders = ["female", "male", "unisex"] as const;
  const balanced: DogName[] = [];
  const queues = genders.map((gender) =>
    examples.filter((name) => name.gender === gender),
  );
  while (balanced.length < 8 && queues.some((queue) => queue.length > 0)) {
    for (const queue of queues) {
      const next = queue.shift();
      if (next && balanced.length < 8) balanced.push(next);
    }
  }
  return balanced.length === 8 ? balanced : examples.slice(0, 8);
}

export function getCompanionExamples(): DogName[] {
  const examples = filterNames().filter((name) => name.gender === "unisex");
  if (examples.length < 12) {
    throw new Error("The local database needs more unisex pet name ideas.");
  }
  return examples.slice(8, 12);
}
