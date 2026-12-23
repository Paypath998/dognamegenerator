export type ToolDepthSection = {
  heading: string;
  subheading: string;
  paragraphs: [string, string];
};

export const toolDepthSections: Record<string, ToolDepthSection[]> = {
  puppy: [
    {
      heading: "Choose a puppy name for the life you will share",
      subheading: "Look beyond the first photograph",
      paragraphs: [
        "A puppy changes as they grow, so it can help to imagine a candidate name on a small puppy and on an adult dog. A name based on a current coat detail or a funny first-day moment may remain charming, but ask whether you will enjoy it during a clinic visit, a neighborhood introduction, and a quiet evening at home. If the name is playful, consider whether it still feels affectionate when the puppy is older. These are reflection prompts, not rules against choosing a specific or humorous name.",
        "If you have not met the puppy yet, prepare a shortlist with different kinds of appeal. Include a sound you like, a name connected to a personal memory, and perhaps one option inspired by appearance. Once you meet the puppy, you can notice which names feel natural without expecting the dog to select one. A quiet response during a new experience is not evidence that a name is wrong. The final choice belongs to the people who will care for the puppy and use the name consistently.",
      ],
    },
    {
      heading: "Make the first practice moments calm and positive",
      subheading: "Help the puppy connect the sound with attention",
      paragraphs: [
        "When you are ready to introduce the name, choose a low-distraction moment while the puppy is nearby. Say it once in a friendly voice and respond warmly when the puppy looks toward you. Attention, a brief game, or an appropriate reward can make the sound part of a pleasant interaction. Keep the moment short; the puppy is learning many things about the new home, and rest is part of settling in.",
        "If the puppy does not respond, make the next opportunity easier rather than repeating the name louder. Wait until the puppy is available, move closer, or reduce competing activity. Avoid using the name only when interrupting behavior. The aim is to make the name a welcoming signal. For broader training questions or behavior concerns, use guidance from a qualified trainer or veterinarian rather than expecting the name itself to teach a behavior.",
      ],
    },
    {
      heading: "Use filters as browsing prompts, not predictions",
      subheading: "Puppy, size, personality, and style labels describe the list",
      paragraphs: [
        "The Puppy quick filter selects records tagged for puppy life stage or any age. The size, personality, and style controls narrow the database by its labels. They do not measure a puppy, predict adult size, or assess behavior. A puppy tagged as playful is not guaranteed to be energetic, and a name tagged for a size is not restricted to dogs of that size.",
        "If a name feels right even though its tag surprises you, trust your own judgment. You can leave advanced options open to explore a broader range, then use one preference at a time when the list feels large. Keeping the controls simple makes the results easier to compare. The filters are there to help you browse; they do not decide what the puppy should be called.",
      ],
    },
    {
      heading: "Compare names in the situations where you will use them",
      subheading: "Try a greeting, a calm call, and a public introduction",
      paragraphs: [
        "A candidate may feel different when spoken than when read. Say each name in an ordinary greeting, a gentle attention call, and an introduction to another person. Notice whether the pronunciation feels comfortable for everyone and whether the sound overlaps with another pet’s name or a common cue. You are checking the name’s usability, not testing the puppy’s response.",
        "If the name has an unusual spelling, ask someone to read it aloud without hearing it first. Decide whether you want to explain the pronunciation on a tag or in a care note. A creative spelling may be meaningful, and a familiar spelling may be easier to share; either can be appropriate. The right balance depends on the household and the name’s personal importance.",
      ],
    },
  ],
  pet: [
    {
      heading: "Understand what this pet-name tool does and does not do",
      subheading: "Interactive results are dog-name records",
      paragraphs: [
        "The generator on this page searches the site’s local dog-name database. Its filters describe dog-name records; they do not switch the interactive tool to a cat, rabbit, bird, or other species-specific database. A separate set of editorial prompts can help you think about naming another companion, but those examples are inspiration rather than filtered results for that animal.",
        "This distinction matters when comparing meanings and tags. A result’s gender, life-stage, size, personality, and style labels come from the dog-name record. They are not a veterinary or behavioral assessment and do not claim that a word belongs to one species. Use the tool for dog names, then adapt the broader advice thoughtfully if you are naming another pet.",
      ],
    },
    {
      heading: "Choose sounds that are distinct in a multi-pet home",
      subheading: "Listen to names together rather than one at a time",
      paragraphs: [
        "When several animals share a home, a name that sounds clear by itself may resemble another pet’s name or a frequently used cue. Say the candidates in a row and listen for similar beginnings, endings, and rhythms. Ask another caregiver to repeat them from a few steps away. The aim is to make everyday communication easier for people, not to apply a strict rule about sounds.",
        "Consider where each name will be used. You may call one pet from a room, speak another name during feeding, or introduce both animals to a visitor. A short nickname can help distinguish two similar names, but it should be shared consistently. Choose forms that household members can pronounce and remember without having to pause to decide which animal they mean.",
      ],
    },
    {
      heading: "Adapt the naming process to the animal in front of you",
      subheading: "Temperament and routine matter more than species formulas",
      paragraphs: [
        "A cat, rabbit, bird, or dog has a different routine and relationship with people. Think about how often you will say the name, who will use it, and whether a sound feels comfortable in the animal’s environment. There is no single formula for a name by species. A short, distinct word may be convenient, while a longer formal choice may work with a familiar nickname.",
        "Avoid assuming that a name must describe the animal’s appearance or behavior. A companion may change as they settle into a home, and first impressions are incomplete. Choose a name the household enjoys using and keep the sound consistent when inviting attention. For species-specific care or behavior questions, consult an appropriate professional; a name list is not a substitute for that guidance.",
      ],
    },
    {
      heading: "Keep species-specific needs separate from name inspiration",
      subheading: "Use reliable care guidance for decisions beyond naming",
      paragraphs: [
        "A shared naming process can bring a household together, but a name list is not a care guide. Animals differ in their needs, sensitivities, and responses to people. If you are naming a pet other than a dog, use species-appropriate information for training, handling, health, and behavior. The broad ideas here—clear pronunciation, a thoughtful shortlist, and agreement among caregivers—are naming prompts only.",
        "If you are choosing names for animals who will share a home, consider how each name sounds when called separately and as a pair. Keep the forms distinct enough for people to use comfortably, and avoid assuming that matching themes are necessary. A personal connection may link the names, or each companion may have a completely different style. Choose a set your household enjoys using and can communicate clearly.",
      ],
    },
  ],
  random: [
    {
      heading: "Treat a random suggestion as a starting point",
      subheading: "A surprise can spark a shortlist, not make the decision",
      paragraphs: [
        "A random batch can help when you have been browsing the same themes for too long. It introduces names you may not have searched for directly, but it cannot know your household, your dog’s story, or what feels comfortable to say. Read the results as prompts. Save the names that create a useful reaction and discard the ones that do not suit your taste.",
        "If a result catches your attention, ask why. You may like its rhythm, recognize a personal reference, or enjoy the contrast with the dog’s appearance. That reason can point toward other names with similar qualities. A random result is useful even when you do not keep the exact name, because it can help clarify what you do and do not want.",
      ],
    },
    {
      heading: "Add filters when you know what you want to exclude",
      subheading: "Narrow deliberately instead of closing off discovery",
      paragraphs: [
        "The random generator starts with a playful style preference. You can adjust advanced filters to focus by size, personality, or style, or choose another quick filter when you want a different group. Apply only the preferences that matter. Too many constraints can make a list feel repetitive, while a broader search can introduce a welcome surprise.",
        "If a filter description does not match your impression of a name, remember that the tags categorize database entries. They do not predict the dog’s behavior or determine the final choice. You can remove a constraint, switch to Any, or visit another tool page. The random mode is most useful when you let it inspire rather than dictate.",
      ],
    },
    {
      heading: "Reroll with purpose when a batch misses the mark",
      subheading: "Notice the pattern in what you reject",
      paragraphs: [
        "If none of the six results appeal, consider what they had in common. Were they too long, too playful, too familiar, or difficult to pronounce? Adjust one filter or describe the quality you want before generating again. This turns regeneration into a way to refine taste rather than pressing the button without direction.",
        "The tool avoids showing the same names again until the eligible pool is exhausted for the active filters. If you change a filter, the available set changes too. Use favorites to preserve promising options and copy a list when you want another person’s reaction. The browser stores these preferences locally, so you can keep a shortlist on the same device.",
      ],
    },
    {
      heading: "Use randomness without assuming it is a recommendation",
      subheading: "There is no objective winner in a generated batch",
      paragraphs: [
        "The order and selection in a random batch do not indicate quality, popularity, or suitability. A name appears because it matches the current filters and generation process, not because it has been ranked as better. Compare candidates with the same personal questions and ignore any pressure to choose the first result.",
        "If you want a more focused set, use the Male, Female, Puppy, or Any filter and adjust advanced options. The filters help organize the records, while your judgment remains central. A random suggestion becomes a good name only when you decide it fits your dog and household.",
      ],
    },
  ],
  male: [
    {
      heading: "Use a male-only list while keeping your naming choice open",
      subheading: "The Male preset filters records, not the name you are allowed to choose",
      paragraphs: [
        "The Male quick filter returns only database entries marked male. It excludes female and unisex records. If you want to browse all gender labels together, choose Any. This makes the page’s starting point precise while keeping the final choice personal. A name from any category can be meaningful to your household; the filter is simply a way to explore one portion of the database.",
        "The male label does not determine the dog’s personality, size, or role in the family. A male dog may be gentle, energetic, cautious, or confident, and those traits can change with context. Use the list as a source of ideas and compare each name by sound, spelling, and everyday comfort rather than assuming that a category describes the individual animal.",
      ],
    },
    {
      heading: "Compare strong, friendly, classic, and playful sounds",
      subheading: "Try more than one style before narrowing your list",
      paragraphs: [
        "A male-dog name can have a bold rhythm, a warm familiar sound, a playful association, or a quiet simplicity. The best direction depends on your taste. Keep candidates with different tones and say each in the same short phrases. This makes it easier to hear what the household prefers and prevents one early idea from defining the whole search.",
        "Tags such as Classic or Funny describe database style categories, not an objective quality. A name’s meaning is also a short prompt rather than a complete history. If a formal origin matters, verify it elsewhere. If the sound simply makes you smile, that can be enough reason to keep it on the shortlist.",
      ],
    },
    {
      heading: "Separate gender labels from personality assumptions",
      subheading: "A male dog does not need to match a naming stereotype",
      paragraphs: [
        "Some names are traditionally associated with strength or masculinity, but there is no requirement to choose them for a male dog. A gentle, funny, food-inspired, or gender-neutral name may be the best fit for your household. Choose a name because you like its sound and association rather than because you expect the dog to behave a certain way.",
        "Personality filters are categories in the name database, not observations of your dog. If the dog is newly adopted or still growing, a first impression may change. Keep the shortlist flexible and imagine whether each name will remain comfortable across different routines and life stages.",
      ],
    },
    {
      heading: "Use advanced filters one at a time when possible",
      subheading: "A focused search is easier to compare",
      paragraphs: [
        "Size, personality, and style filters can make the result set more specific. If you are not sure what you want, leave them open and notice the kinds of names you prefer. You can then add a single preference and compare. This approach makes it easier to see which filter helped and avoids narrowing the list more than you intended.",
        "If a name seems suitable despite a tag, trust your own judgment. A record’s size or personality label does not limit who can use the name. For unisex entries, switch the quick filter to Any. The Male setting remains limited to male records so the list behaves as its label promises.",
      ],
    },
  ],
  female: [
    {
      heading: "Use a female-only list while leaving the decision personal",
      subheading: "The Female preset returns female records only",
      paragraphs: [
        "The Female quick filter returns only database entries marked female. It excludes male and unisex records. Choose Any when you want to browse all gender labels together. This keeps the tool’s preset clear without limiting your final choice; you can choose any name that feels right for your dog and household.",
        "A female label does not describe the dog’s personality or tell you what style to prefer. A female dog may be playful, quiet, confident, or still settling into a new home. Use the filter to find a focused starting list, then compare the results by sound, spelling, and personal meaning rather than treating gender as a naming rule.",
      ],
    },
    {
      heading: "Explore a range of styles without relying on stereotypes",
      subheading: "Sweet, bold, classic, and humorous can all be considered",
      paragraphs: [
        "Some people like soft, melodic names; others prefer a confident sound or a playful reference. You can explore several styles without assuming that a female dog must have a traditionally feminine name. Keep a few different candidates and say each aloud. A name’s rhythm and comfort may matter more to you than its label or the story behind it.",
        "Style and personality tags categorize the database entries. They do not evaluate your dog and do not make a name more suitable. Use the categories to browse, then rely on your own taste. If a name’s language origin or cultural history is important, verify it with a reliable source rather than relying on a short card description.",
      ],
    },
    {
      heading: "Test each candidate in your normal voice",
      subheading: "Listen for clarity in home and public settings",
      paragraphs: [
        "Say the name in a greeting, a calm attention call, and an introduction to another person. Notice whether it is easy to pronounce and whether the sound is distinct from other household names or common cues. Ask another caregiver to say it too. You are checking how the name works for people, not asking the dog to demonstrate a preference.",
        "If the spelling is unusual, ask someone to read it without hearing the pronunciation first. You can choose a distinctive spelling, but decide whether you are comfortable explaining it on a tag or care note. A short everyday form can work alongside a longer formal name when the household shares the same pronunciation.",
      ],
    },
    {
      heading: "Use gender filters accurately when browsing",
      subheading: "Switch to Any to see unisex and male entries",
      paragraphs: [
        "The Female filter does not include unisex names. If you want a broader comparison, select Any; it includes female, male, and unisex records. You can then compare names by sound or theme. The filters are designed to make browsing predictable, while the final decision remains yours.",
        "If a name from another category feels right, you are free to choose it. The generator’s labels describe how the database classifies an entry; they do not define what a dog may be called. Use the page that helps you explore and switch filters whenever you want a different set of ideas.",
      ],
    },
  ],
};

export function getToolDepthSections(key: string) {
  const sections = toolDepthSections[key];
  if (!sections) {
    throw new Error(`Missing long-form content for tool page: ${key}`);
  }
  return sections;
}
