export interface JobPosition {
  id: string;
  title: string;
  type: string; // "Seasonal" | "Year-Round / On-Call"
  pay: string;
  description: string;
  requirements: string[];
  expectations: string[];
}

export const careersConfig: {
  headline: string;
  subheadline: string;
  positions: JobPosition[];
} = {
  headline: "Join the Unique Lawn Care & Tree Crew",
  subheadline: "We are always looking for dependable, hard-working team members who take pride in doing quality work across Shelby Township and surrounding areas.",
  positions: [
    {
      id: "seasonal-crew",
      title: "Seasonal Crew Member (Spring / Summer / Fall)",
      type: "Seasonal Full-Time / Part-Time",
      pay: "Competitive pay based on experience",
      description: "Hands-on work across landscaping installations, bed maintenance, lawn care, tree ground support, and seasonal cleanups.",
      requirements: [
        "Valid driver's license with a clean driving record",
        "Ability to safely back up a truck and utility trailer",
        "Experience operating commercial mowers, trimmers, and landscape equipment",
        "Willingness to perform lawn care, landscaping, and tree support work",
        "Physical stamina and ability to work in varying outdoor weather conditions",
      ],
      expectations: [
        "Reliable transportation and punctual arrival every morning",
        "Shows up prepared with appropriate work gear",
        "Respectful communication with crew leaders and property owners",
        "Safety-first mindset on every job site",
      ],
    },
    {
      id: "year-round-on-call",
      title: "Year-Round / On-Call Crew (Tree Work & Snow Management)",
      type: "Year-Round / On-Call Hourly",
      pay: "Competitive pay based on experience (Emergency/Snow differential)",
      description: "Year-round field operations including tree trimming/removal ground work, chainsaw operation, and on-call winter snow plowing and salting.",
      requirements: [
        "Valid driver's license (must be eligible to drive company trucks)",
        "Experience backing up trailers in tight residential driveways and lots",
        "Experience with chainsaws, chippers, or snow plowing equipment",
        "Availability on short notice for winter snow events and emergency tree storms",
      ],
      expectations: [
        "Available and responsive when called for snow or storm emergencies",
        "Dependable work ethic in cold and challenging conditions",
        "Ability to work long shifts during major Michigan winter storm events",
        "Commitment to equipment maintenance and vehicle care",
      ],
    },
  ],
};
