const shortBio =
  "Ashvin Praveen is Co-founder & CEO of Cleve, a fast-growing Malaysian AI startup helping entrepreneurs and professionals transform their raw ideas into content that amplifies their message. Cleve has 40,000+ users and is used in 100+ countries.";

const fullBio = `${shortBio}

Ashvin has worked with numerous founders, C-suites and creators to build their personal brands and drive their message. As Co-founder & CEO of Cleve, he focuses on building world class AI applications. He is Director of the National AI Competition (NAIC) 2026, Malaysia's largest national AI competition for youth, run by Rakan Tutor with Sunway University. He is also a founding member and resident of Malaysian.ai.

Ashvin is known for his insights on the future of AI and the capabilities of the technologies as well as what we can do to fully leverage AI in improving our productivity and capabilities. He and his team are experimenting daily at the cutting edge of AI and regularly share insights on social media about their learnings.

On stage, Ashvin speaks passionately about AI's role in creativity, the future of personal branding, and the messy realities of entrepreneurship.

When he's not building Cleve, Ashvin enjoys exploring different creative formats, from performing music and producing videos, to vibe coding and tinkering with the latest tech.`;

export type Bio = {
  /** Character limit this bio is written for. The full bio has none. */
  limit: number | null;
  text: string;
};

/** Shortest first. Each bio must fit its own limit. */
export const bios: readonly Bio[] = [
  {
    limit: 100,
    text: "Ashvin Praveen is Co-founder & CEO of Cleve, an AI second brain for people and teams.",
  },
  {
    limit: 160,
    text: "Ashvin Praveen is Co-founder & CEO of Cleve, a Malaysian AI startup with 40,000+ users in 100+ countries. He builds AI tools for writing and thinking.",
  },
  {
    limit: 300,
    text: "Ashvin Praveen is Co-founder & CEO of Cleve, a Malaysian AI startup with 40,000+ users in 100+ countries. He builds AI tools for writing and thinking, and speaks about AI, creativity and entrepreneurship. He is also a founding member and resident of Malaysian.ai.",
  },
  {
    limit: 500,
    text: "Ashvin Praveen is Co-founder & CEO of Cleve, a Malaysian AI startup building an AI second brain for people and teams. Backed by Antler, Cleve has grown organically to 40,000+ users in 100+ countries. Its LinkedIn Wrapped went from 0 to 110,000 users in 4 weeks. Ashvin is also a founding member and resident of Malaysian.ai. He speaks about AI's role in creativity and the messy realities of entrepreneurship.",
  },
  {
    limit: 1000,
    text: `Ashvin Praveen is Co-founder & CEO of Cleve, a Malaysian AI startup building an AI second brain for people and teams. Backed by Antler, Cleve has grown organically to 40,000+ users in 100+ countries. Its LinkedIn Wrapped went from 0 to 110,000 users in 4 weeks.

Ashvin is Director of the National AI Competition (NAIC) 2026, Malaysia's largest national AI competition for youth, run by Rakan Tutor with Sunway University. He is also a founding member and resident of Malaysian.ai. Before Cleve, he was a Founder in Residence at Antler and co-founded whacked, a content agency that helped 40+ founders and entrepreneurs build their brands online.

On stage, he speaks about AI's role in creativity, how products go viral, and the messy realities of entrepreneurship. When he's not building Cleve, he enjoys performing music, producing videos and vibe coding.`,
  },
  { limit: null, text: fullBio },
];

/** The longest bio within the limit, or null when even the shortest is too long. */
export function longestBioWithin(maxCharacters: number): Bio | null {
  return bios.filter((bio) => bio.text.length <= maxCharacters).at(-1) ?? null;
}
