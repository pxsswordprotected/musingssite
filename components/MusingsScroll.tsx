"use client";

import { useEffect, useRef, useState } from "react";

interface ArenaBlock {
  id: number;
  class: "Text" | "Image" | "Link" | "Media" | "Attachment";
  title: string | null;
  content: string | null;
  description: string | null;
  created_at: string;
}

interface Musing {
  id: string;
  date: string;
  content: string;
  timestamp: number;
  tags: string[];
}

interface MusingWithId {
  id: string;
  content: string;
  tags: string[];
}

interface DateGroup {
  date: string;
  musings: MusingWithId[];
}

interface MusingsScrollProps {
  arenaBlocks: ArenaBlock[];
}

const hardcodedMusings: Musing[] = [
  // November 2025
  {
    id: "h1",
    date: "11.15.25",
    content: "the best work comes from the edges, not the center",
    timestamp: new Date("2025-11-15").getTime(),
    tags: ["creative"],
  },
  {
    id: "h2",
    date: "11.15.25",
    content:
      "watched old interviews with musicians talking about their creative process. they all say the same thing in different ways: trust the chaos",
    timestamp: new Date("2025-11-15").getTime(),
    tags: ["process", "creative"],
  },
  {
    id: "h3",
    date: "11.15.25",
    content:
      "comfort is the enemy of growth but also necessary for recovery. the trick is knowing which one you need",
    timestamp: new Date("2025-11-15").getTime(),
    tags: ["growth", "life"],
  },

  {
    id: "h4",
    date: "11.16.25",
    content: "constraints breed creativity in ways abundance never could",
    timestamp: new Date("2025-11-16").getTime(),
    tags: ["creative", "process"],
  },
  {
    id: "h5",
    date: "11.16.25",
    content:
      "every piece of work is a time capsule of who you were when you made it",
    timestamp: new Date("2025-11-16").getTime(),
    tags: ["creative", "reflection"],
  },
  {
    id: "h6",
    date: "11.16.25",
    content: "the things you notice are the things that make you unique",
    timestamp: new Date("2025-11-16").getTime(),
    tags: ["identity"],
  },
  {
    id: "h7",
    date: "11.16.25",
    content: "perfectionism is just fear wearing a fancy mask",
    timestamp: new Date("2025-11-16").getTime(),
    tags: ["fear", "process"],
  },

  {
    id: "h8",
    date: "11.18.25",
    content:
      "taste is just pattern recognition trained on thousands of micro-decisions",
    timestamp: new Date("2025-11-18").getTime(),
    tags: ["taste", "creative"],
  },
  {
    id: "h9",
    date: "11.18.25",
    content: "the work you avoid is usually the work you need to do",
    timestamp: new Date("2025-11-18").getTime(),
    tags: ["resistance", "process"],
  },
  {
    id: "h10",
    date: "11.18.25",
    content: "inspiration is bullshit. showing up is the thing",
    timestamp: new Date("2025-11-18").getTime(),
    tags: ["discipline", "process"],
  },

  {
    id: "h11",
    date: "11.20.25",
    content:
      "the gap between your taste and your ability is where the work happens",
    timestamp: new Date("2025-11-20").getTime(),
    tags: ["taste", "growth"],
  },
  {
    id: "h12",
    date: "11.20.25",
    content: "every artist you admire sucked for longer than you think",
    timestamp: new Date("2025-11-20").getTime(),
    tags: ["growth", "persistence"],
  },
  {
    id: "h13",
    date: "11.20.25",
    content: "skills compound slowly then suddenly",
    timestamp: new Date("2025-11-20").getTime(),
    tags: ["growth"],
  },
  {
    id: "h14",
    date: "11.20.25",
    content:
      "the audience can tell when you're lying to them, even if they can't explain how",
    timestamp: new Date("2025-11-20").getTime(),
    tags: ["authenticity"],
  },
  {
    id: "h15",
    date: "11.20.25",
    content: "your weird is your edge",
    timestamp: new Date("2025-11-20").getTime(),
    tags: ["identity", "creative"],
  },

  {
    id: "h16",
    date: "11.22.25",
    content:
      "being precious about your work is the fastest way to make mediocre shit",
    timestamp: new Date("2025-11-22").getTime(),
    tags: ["process"],
  },
  {
    id: "h17",
    date: "11.22.25",
    content: "volume beats perfection every time",
    timestamp: new Date("2025-11-22").getTime(),
    tags: ["process", "shipping"],
  },
  {
    id: "h18",
    date: "11.22.25",
    content: "the work teaches you how to do the work",
    timestamp: new Date("2025-11-22").getTime(),
    tags: ["process", "growth"],
  },

  {
    id: "h19",
    date: "11.25.25",
    content: "attention to detail is just another word for giving a fuck",
    timestamp: new Date("2025-11-25").getTime(),
    tags: ["craft", "care"],
  },
  {
    id: "h20",
    date: "11.25.25",
    content: "craftsmanship is love made visible",
    timestamp: new Date("2025-11-25").getTime(),
    tags: ["craft"],
  },
  {
    id: "h21",
    date: "11.25.25",
    content:
      "the difference between good and great is in the things most people won't notice",
    timestamp: new Date("2025-11-25").getTime(),
    tags: ["craft", "taste"],
  },
  {
    id: "h22",
    date: "11.25.25",
    content:
      "quality is expensive because it requires care and time and both are finite",
    timestamp: new Date("2025-11-25").getTime(),
    tags: ["craft", "care"],
  },

  {
    id: "h23",
    date: "11.28.25",
    content: "the work that matters most is usually the work that scares you",
    timestamp: new Date("2025-11-28").getTime(),
    tags: ["fear", "resistance"],
  },
  {
    id: "h24",
    date: "11.28.25",
    content: "vulnerability in art isn't weakness, it's the whole point",
    timestamp: new Date("2025-11-28").getTime(),
    tags: ["vulnerability", "creative"],
  },
  {
    id: "h25",
    date: "11.28.25",
    content:
      "if you're not a little embarrassed by what you're making, you're playing it too safe",
    timestamp: new Date("2025-11-28").getTime(),
    tags: ["vulnerability", "risk"],
  },

  // December 2025
  {
    id: "h26",
    date: "12.1.25",
    content: "iteration is just organized stubbornness",
    timestamp: new Date("2025-12-01").getTime(),
    tags: ["process", "persistence"],
  },
  {
    id: "h27",
    date: "12.1.25",
    content: "first drafts are supposed to be garbage. that's their job",
    timestamp: new Date("2025-12-01").getTime(),
    tags: ["process"],
  },
  {
    id: "h28",
    date: "12.1.25",
    content:
      "the editing process is where you figure out what you were actually trying to say",
    timestamp: new Date("2025-12-01").getTime(),
    tags: ["process", "editing"],
  },
  {
    id: "h29",
    date: "12.1.25",
    content:
      "sometimes you have to make the wrong thing to figure out the right thing",
    timestamp: new Date("2025-12-01").getTime(),
    tags: ["process"],
  },

  {
    id: "h30",
    date: "12.3.25",
    content:
      "you can feel when someone phoned it in. energy is tangible even through screens",
    timestamp: new Date("2025-12-03").getTime(),
    tags: ["care", "authenticity"],
  },
  {
    id: "h31",
    date: "12.3.25",
    content:
      "people can sense effort even when they don't know what went into it",
    timestamp: new Date("2025-12-03").getTime(),
    tags: ["care", "craft"],
  },
  {
    id: "h32",
    date: "12.3.25",
    content: "the work carries the energy you put into it",
    timestamp: new Date("2025-12-03").getTime(),
    tags: ["care"],
  },

  {
    id: "h33",
    date: "12.5.25",
    content: "the best ideas usually sound stupid at first",
    timestamp: new Date("2025-12-05").getTime(),
    tags: ["ideas", "creative"],
  },
  {
    id: "h34",
    date: "12.5.25",
    content:
      "if everyone gets it immediately, it's probably not that interesting",
    timestamp: new Date("2025-12-05").getTime(),
    tags: ["ideas"],
  },
  {
    id: "h35",
    date: "12.5.25",
    content: "the novel becomes obvious in retrospect",
    timestamp: new Date("2025-12-05").getTime(),
    tags: ["ideas"],
  },
  {
    id: "h36",
    date: "12.5.25",
    content: "weird ideas need protection in their early stages",
    timestamp: new Date("2025-12-05").getTime(),
    tags: ["ideas", "process"],
  },

  {
    id: "h37",
    date: "12.8.25",
    content:
      "shipping imperfect work is better than perfecting work that never ships",
    timestamp: new Date("2025-12-08").getTime(),
    tags: ["shipping"],
  },
  {
    id: "h38",
    date: "12.8.25",
    content: "done is better than perfect",
    timestamp: new Date("2025-12-08").getTime(),
    tags: ["shipping"],
  },
  {
    id: "h39",
    date: "12.8.25",
    content: "you learn more from shipping than from endless refinement",
    timestamp: new Date("2025-12-08").getTime(),
    tags: ["shipping", "growth"],
  },
  {
    id: "h40",
    date: "12.8.25",
    content: "the market doesn't care about your perfectionism",
    timestamp: new Date("2025-12-08").getTime(),
    tags: ["shipping"],
  },
  {
    id: "h41",
    date: "12.8.25",
    content: "release and iterate beats polish and delay",
    timestamp: new Date("2025-12-08").getTime(),
    tags: ["shipping", "process"],
  },

  {
    id: "h42",
    date: "12.10.25",
    content: "authenticity is just having the balls to show your actual self",
    timestamp: new Date("2025-12-10").getTime(),
    tags: ["authenticity", "vulnerability"],
  },
  {
    id: "h43",
    date: "12.10.25",
    content:
      "the parts of yourself you try to hide are usually the most interesting parts",
    timestamp: new Date("2025-12-10").getTime(),
    tags: ["authenticity", "identity"],
  },
  {
    id: "h44",
    date: "12.10.25",
    content: "people don't connect with perfect, they connect with real",
    timestamp: new Date("2025-12-10").getTime(),
    tags: ["authenticity"],
  },

  {
    id: "h45",
    date: "12.12.25",
    content: "great design is invisible until you try to change it",
    timestamp: new Date("2025-12-12").getTime(),
    tags: ["design", "craft"],
  },
  {
    id: "h46",
    date: "12.12.25",
    content:
      "the best solutions feel obvious only after someone figures them out",
    timestamp: new Date("2025-12-12").getTime(),
    tags: ["design", "ideas"],
  },
  {
    id: "h47",
    date: "12.12.25",
    content:
      "simplicity is expensive because it takes time to figure out what to remove",
    timestamp: new Date("2025-12-12").getTime(),
    tags: ["design", "editing"],
  },
  {
    id: "h48",
    date: "12.12.25",
    content:
      "design is making a thousand tiny decisions and hoping they add up to something coherent",
    timestamp: new Date("2025-12-12").getTime(),
    tags: ["design", "process"],
  },

  {
    id: "h49",
    date: "12.15.25",
    content: "the most valuable skill is knowing when to start over",
    timestamp: new Date("2025-12-15").getTime(),
    tags: ["process"],
  },
  {
    id: "h50",
    date: "12.15.25",
    content: "sunk cost fallacy kills more projects than lack of talent",
    timestamp: new Date("2025-12-15").getTime(),
    tags: ["process"],
  },
  {
    id: "h51",
    date: "12.15.25",
    content:
      "sometimes the fastest way forward is to delete everything and start fresh",
    timestamp: new Date("2025-12-15").getTime(),
    tags: ["process"],
  },

  {
    id: "h52",
    date: "12.18.25",
    content: "passion without discipline is just loud mediocrity",
    timestamp: new Date("2025-12-18").getTime(),
    tags: ["discipline"],
  },
  {
    id: "h53",
    date: "12.18.25",
    content: "enthusiasm gets you started, systems keep you going",
    timestamp: new Date("2025-12-18").getTime(),
    tags: ["discipline", "process"],
  },
  {
    id: "h54",
    date: "12.18.25",
    content: "motivation is unreliable. routine is everything",
    timestamp: new Date("2025-12-18").getTime(),
    tags: ["discipline"],
  },
  {
    id: "h55",
    date: "12.18.25",
    content: "the pros show up even when they don't feel like it",
    timestamp: new Date("2025-12-18").getTime(),
    tags: ["discipline", "persistence"],
  },

  {
    id: "h56",
    date: "12.20.25",
    content: "your influences show up whether you want them to or not",
    timestamp: new Date("2025-12-20").getTime(),
    tags: ["influence", "creative"],
  },
  {
    id: "h57",
    date: "12.20.25",
    content: "steal from artists you admire, then make it your own",
    timestamp: new Date("2025-12-20").getTime(),
    tags: ["influence", "creative"],
  },
  {
    id: "h58",
    date: "12.20.25",
    content: "influence is inevitable. pretending otherwise is dishonest",
    timestamp: new Date("2025-12-20").getTime(),
    tags: ["influence"],
  },
  {
    id: "h59",
    date: "12.20.25",
    content: "your taste is just the sum of everything you've consumed",
    timestamp: new Date("2025-12-20").getTime(),
    tags: ["taste", "influence"],
  },
  {
    id: "h60",
    date: "12.20.25",
    content: "originality is just a unique combination of familiar things",
    timestamp: new Date("2025-12-20").getTime(),
    tags: ["creative", "ideas"],
  },

  {
    id: "h61",
    date: "12.23.25",
    content: "the craft is in the details no one will notice",
    timestamp: new Date("2025-12-23").getTime(),
    tags: ["craft"],
  },
  {
    id: "h62",
    date: "12.23.25",
    content: "people might not see the details but they feel them",
    timestamp: new Date("2025-12-23").getTime(),
    tags: ["craft", "care"],
  },
  {
    id: "h63",
    date: "12.23.25",
    content:
      "the difference between amateur and professional is how much you care about the invisible stuff",
    timestamp: new Date("2025-12-23").getTime(),
    tags: ["craft", "care"],
  },

  // January 2026
  {
    id: "h64",
    date: "1.2.26",
    content: "resistance is the compass pointing to what matters",
    timestamp: new Date("2026-01-02").getTime(),
    tags: ["resistance"],
  },
  {
    id: "h65",
    date: "1.2.26",
    content:
      "the things you resist the most are usually the things you need to do",
    timestamp: new Date("2026-01-02").getTime(),
    tags: ["resistance", "growth"],
  },
  {
    id: "h66",
    date: "1.2.26",
    content: "fear is a sign you're onto something",
    timestamp: new Date("2026-01-02").getTime(),
    tags: ["fear", "resistance"],
  },
  {
    id: "h67",
    date: "1.2.26",
    content: "if it was easy, everyone would do it",
    timestamp: new Date("2026-01-02").getTime(),
    tags: ["persistence"],
  },

  {
    id: "h68",
    date: "1.5.26",
    content: "every master was once a disaster who kept going",
    timestamp: new Date("2026-01-05").getTime(),
    tags: ["persistence", "growth"],
  },
  {
    id: "h69",
    date: "1.5.26",
    content: "persistence beats talent when talent doesn't persist",
    timestamp: new Date("2026-01-05").getTime(),
    tags: ["persistence"],
  },
  {
    id: "h70",
    date: "1.5.26",
    content: "the only way to fail is to stop trying",
    timestamp: new Date("2026-01-05").getTime(),
    tags: ["persistence"],
  },

  {
    id: "h71",
    date: "1.8.26",
    content: "the work speaks louder than the artist statement ever will",
    timestamp: new Date("2026-01-08").getTime(),
    tags: ["creative"],
  },
  {
    id: "h72",
    date: "1.8.26",
    content: "if you have to explain it, it probably doesn't work",
    timestamp: new Date("2026-01-08").getTime(),
    tags: ["creative"],
  },
  {
    id: "h73",
    date: "1.8.26",
    content: "the work should stand on its own",
    timestamp: new Date("2026-01-08").getTime(),
    tags: ["creative"],
  },
  {
    id: "h74",
    date: "1.8.26",
    content: "meaning emerges from the work, not from the explanation",
    timestamp: new Date("2026-01-08").getTime(),
    tags: ["creative"],
  },

  {
    id: "h75",
    date: "1.12.26",
    content: "originality is just connecting dots others haven't connected yet",
    timestamp: new Date("2026-01-12").getTime(),
    tags: ["ideas", "creative"],
  },
  {
    id: "h76",
    date: "1.12.26",
    content: "creativity is combinatorial",
    timestamp: new Date("2026-01-12").getTime(),
    tags: ["creative"],
  },
  {
    id: "h77",
    date: "1.12.26",
    content: "new ideas are just old ideas in new contexts",
    timestamp: new Date("2026-01-12").getTime(),
    tags: ["ideas"],
  },
  {
    id: "h78",
    date: "1.12.26",
    content: "your unique perspective is your superpower",
    timestamp: new Date("2026-01-12").getTime(),
    tags: ["identity"],
  },
  {
    id: "h79",
    date: "1.12.26",
    content: "nobody sees the world exactly like you do",
    timestamp: new Date("2026-01-12").getTime(),
    tags: ["identity"],
  },

  {
    id: "h80",
    date: "1.15.26",
    content: "you have to make a lot of bad shit before you can make good shit",
    timestamp: new Date("2026-01-15").getTime(),
    tags: ["growth", "process"],
  },
  {
    id: "h81",
    date: "1.15.26",
    content: "quantity leads to quality",
    timestamp: new Date("2026-01-15").getTime(),
    tags: ["process"],
  },
  {
    id: "h82",
    date: "1.15.26",
    content:
      "your early work is supposed to suck. that's how you get to the good stuff",
    timestamp: new Date("2026-01-15").getTime(),
    tags: ["growth"],
  },
  {
    id: "h83",
    date: "1.15.26",
    content: "every expert was once a beginner who sucked at it",
    timestamp: new Date("2026-01-15").getTime(),
    tags: ["growth"],
  },

  {
    id: "h84",
    date: "1.18.26",
    content:
      "the creative process is messy and non-linear and that's the point",
    timestamp: new Date("2026-01-18").getTime(),
    tags: ["process", "creative"],
  },
  {
    id: "h85",
    date: "1.18.26",
    content: "progress isn't a straight line",
    timestamp: new Date("2026-01-18").getTime(),
    tags: ["growth"],
  },
  {
    id: "h86",
    date: "1.18.26",
    content: "embrace the chaos, it's where the good stuff happens",
    timestamp: new Date("2026-01-18").getTime(),
    tags: ["process"],
  },

  {
    id: "h87",
    date: "1.22.26",
    content: "comparison is the thief of joy but also a decent motivator",
    timestamp: new Date("2026-01-22").getTime(),
    tags: ["life"],
  },
  {
    id: "h88",
    date: "1.22.26",
    content: "use comparison as fuel, not as a weapon against yourself",
    timestamp: new Date("2026-01-22").getTime(),
    tags: ["life", "growth"],
  },
  {
    id: "h89",
    date: "1.22.26",
    content: "everyone's on their own timeline",
    timestamp: new Date("2026-01-22").getTime(),
    tags: ["life"],
  },
  {
    id: "h90",
    date: "1.22.26",
    content: "your only competition is who you were yesterday",
    timestamp: new Date("2026-01-22").getTime(),
    tags: ["growth"],
  },

  {
    id: "h91",
    date: "1.25.26",
    content: "finishing is a skill separate from creating",
    timestamp: new Date("2026-01-25").getTime(),
    tags: ["shipping", "process"],
  },
  {
    id: "h92",
    date: "1.25.26",
    content: "starting is easy. finishing is the hard part",
    timestamp: new Date("2026-01-25").getTime(),
    tags: ["shipping"],
  },
  {
    id: "h93",
    date: "1.25.26",
    content: "the last 10% takes 90% of the effort",
    timestamp: new Date("2026-01-25").getTime(),
    tags: ["shipping", "craft"],
  },
  {
    id: "h94",
    date: "1.25.26",
    content: "done beats perfect",
    timestamp: new Date("2026-01-25").getTime(),
    tags: ["shipping"],
  },
];

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const year = String(date.getFullYear()).slice(-2);
  return `${month}.${day}.${year}`;
}

function extractBlockContent(block: ArenaBlock): string {
  if (block.content) return block.content;
  if (block.description) return block.description;
  return "";
}

function extractTags(block: ArenaBlock): string[] {
  const description = block.description || block.title || "";
  const matches = description.match(/#[\w-]+/g) || [];
  return matches.map((tag: string) => tag.slice(1));
}

export default function MusingsScroll({ arenaBlocks }: MusingsScrollProps) {
  const [activeDate, setActiveDate] = useState<string | null>(null);
  const [hoveredMusing, setHoveredMusing] = useState<string | null>(null);
  const [hoveredDate, setHoveredDate] = useState<string | null>(null);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const sectionRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const intersectingEntries = useRef<Map<string, IntersectionObserverEntry>>(
    new Map(),
  );

  // Convert arena blocks to musings
  const arenaMusings: Musing[] = arenaBlocks
    .map((block) => {
      const content = extractBlockContent(block);
      if (!content) return null;
      return {
        id: `arena-${block.id}`,
        date: formatDate(block.created_at),
        content,
        timestamp: new Date(block.created_at).getTime(),
        tags: extractTags(block),
      };
    })
    .filter((m): m is Musing => m !== null);

  // Combine and sort all musings
  const allMusings = [...hardcodedMusings, ...arenaMusings].sort(
    (a, b) => b.timestamp - a.timestamp,
  );

  // Filter by tag if selected
  const filteredMusings = selectedTag
    ? allMusings.filter((m) => m.tags.includes(selectedTag))
    : allMusings;

  // Group musings by date
  const groupedMusings: DateGroup[] = filteredMusings.reduce((acc, musing) => {
    const existing = acc.find((g) => g.date === musing.date);
    if (existing) {
      existing.musings.push({
        id: musing.id,
        content: musing.content,
        tags: musing.tags,
      });
    } else {
      acc.push({
        date: musing.date,
        musings: [
          { id: musing.id, content: musing.content, tags: musing.tags },
        ],
      });
    }
    return acc;
  }, [] as DateGroup[]);

  // Smart boundary detection - only activates edges if intersection observer found nothing
  useEffect(() => {
    const handleScroll = () => {
      // Check if intersection observer has found any visible dates
      let maxRatio = 0;
      intersectingEntries.current.forEach((entry) => {
        if (entry.intersectionRatio > maxRatio) {
          maxRatio = entry.intersectionRatio;
        }
      });

      // Only use boundary detection if no dates are in the detection zone
      if (maxRatio === 0 && groupedMusings.length > 0) {
        const scrollTop = window.scrollY;
        const windowHeight = window.innerHeight;
        const docHeight = document.documentElement.scrollHeight;
        const scrollPercentage = scrollTop / (docHeight - windowHeight);

        // Small boundary zones (10% instead of 20%)
        if (scrollPercentage < 0.1) {
          setActiveDate(groupedMusings[0].date);
        } else if (scrollPercentage > 0.9) {
          setActiveDate(groupedMusings[groupedMusings.length - 1].date);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check initial position

    return () => window.removeEventListener("scroll", handleScroll);
  }, [groupedMusings]);

  useEffect(() => {
    // Clear previous entries when data changes
    intersectingEntries.current.clear();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const date = entry.target.getAttribute("data-date");
          if (!date) return;

          if (entry.isIntersecting) {
            intersectingEntries.current.set(date, entry);
          } else {
            intersectingEntries.current.delete(date);
          }
        });

        // Find the entry with the highest intersection ratio
        let maxRatio = 0;
        let mostVisibleDate: string | null = null;

        intersectingEntries.current.forEach((entry, date) => {
          if (entry.intersectionRatio > maxRatio) {
            maxRatio = entry.intersectionRatio;
            mostVisibleDate = date;
          }
        });

        if (mostVisibleDate) {
          setActiveDate(mostVisibleDate);
        }
      },
      {
        threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
        rootMargin: "-30% 0px -30% 0px",
      },
    );

    // Small delay to ensure refs are set
    const timeoutId = setTimeout(() => {
      Object.values(sectionRefs.current).forEach((ref) => {
        if (ref) observer.observe(ref);
      });
    }, 100);

    return () => {
      clearTimeout(timeoutId);
      observer.disconnect();
    };
  }, [groupedMusings]);

  // Click date to scroll to it and activate
  const handleDateClick = (date: string) => {
    const element = sectionRefs.current[date];
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
      setActiveDate(date);
    }
  };

  return (
    <div style={{ padding: "4rem 2rem" }}>
      {selectedTag && (
        <div
          style={{
            position: "fixed",
            top: "2rem",
            left: "2rem",
            zIndex: 100,
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            fontSize: "14px",
          }}
        >
          <span style={{ opacity: 0.5 }}>filtering by:</span>
          <span>{selectedTag}</span>
          <button
            onClick={() => setSelectedTag(null)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: "14px",
              opacity: 0.5,
              padding: "0 0.25rem",
            }}
          >
            x
          </button>
        </div>
      )}
      {groupedMusings.map((group) => {
        const isActive = activeDate === group.date;
        const isHovered = hoveredDate === group.date;
        const opacity = isActive ? 1 : isHovered ? 0.7 : 0.5;
        const blur = isActive
          ? "blur(0px)"
          : isHovered
            ? "blur(0.3px)"
            : "blur(0.5px)";
        const scale = isActive ? "scale(1)" : "scale(0.99)";

        return (
          <div
            key={group.date}
            ref={(el) => {
              sectionRefs.current[group.date] = el;
            }}
            data-date={group.date}
            style={{
              display: "grid",
              gridTemplateColumns: "340px 1fr",
              gap: "48px",
              marginBottom: "4rem",
              opacity,
              filter: blur,
              transform: scale,
              transition:
                "opacity 0.4s ease, filter 0.4s ease, transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
            }}
          >
            <div
              onClick={() => handleDateClick(group.date)}
              onMouseEnter={() => setHoveredDate(group.date)}
              onMouseLeave={() => setHoveredDate(null)}
              style={{
                fontSize: "1.2rem",
                fontWeight: "400",
                textAlign: "right",
                cursor: "pointer",
              }}
            >
              {group.date}
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "1.5rem",
                maxWidth: "75ch",
              }}
            >
              {group.musings.map((musing) => (
                <div
                  key={musing.id}
                  style={{
                    fontSize: "16px",
                    lineHeight: "1.6",
                  }}
                  onMouseEnter={() => isActive && setHoveredMusing(musing.id)}
                  onMouseLeave={() => setHoveredMusing(null)}
                >
                  <span>{musing.content}</span>
                  {isActive &&
                    hoveredMusing === musing.id &&
                    musing.tags.length > 0 && (
                      <span
                        style={{
                          opacity: 0,
                          animation: "fadeIn 0.2s ease forwards",
                        }}
                      >
                        <span style={{ opacity: 0.3 }}> · </span>
                        {musing.tags.map((tag, idx) => (
                          <span key={tag}>
                            <button
                              onClick={() => setSelectedTag(tag)}
                              style={{
                                background: "none",
                                border: "none",
                                cursor: "pointer",
                                fontSize: "14px",
                                opacity: 0.5,
                                padding: 0,
                                transition: "opacity 0.2s ease",
                              }}
                              onMouseEnter={(e) =>
                                (e.currentTarget.style.opacity = "1")
                              }
                              onMouseLeave={(e) =>
                                (e.currentTarget.style.opacity = "0.5")
                              }
                            >
                              {tag}
                            </button>
                            {idx < musing.tags.length - 1 && (
                              <span style={{ opacity: 0.3 }}>, </span>
                            )}
                          </span>
                        ))}
                      </span>
                    )}
                </div>
              ))}
            </div>
          </div>
        );
      })}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        ::selection {
          background: #000;
          color: #fff;
        }
        ::-moz-selection {
          background: #000;
          color: #fff;
        }
      `}</style>
    </div>
  );
}
