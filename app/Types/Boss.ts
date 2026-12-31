import type { Foe } from "../Game/combat";

export interface Boss extends Foe {
  name: string;
  title: string;
  lore: string;
  portrait: string;
  tells: { sweep: string; slam: string; open: string };
}

export const BOSSES: Boss[] = [
  {
    name: "Gideon, the Hollow Lord",
    title: "Corrupted Paladin",
    lore: "He swore to guard the gate. He still does, long after the oath rotted.",
    portrait: "/boss-gideon.svg",
    hp: 420,
    sweep: 22,
    slam: 34,
    pattern: ["sweep", "slam", "open"],
    enraged: ["sweep", "sweep", "slam", "open"],
    tells: {
      sweep: "His blade glints as it swings wide",
      slam: "He raises the maul high, wreathed in red",
      open: "His guard drops. He breathes hard",
    },
  },
  {
    name: "Lady Elara, Void Sorceress",
    title: "Voice of the Void",
    lore: "Her spells answer a moon that no longer rises.",
    portrait: "/boss-elara.svg",
    hp: 500,
    sweep: 30,
    slam: 46,
    pattern: ["slam", "sweep", "open", "sweep"],
    enraged: ["slam", "slam", "sweep", "open"],
    tells: {
      sweep: "A silver lance of light gathers",
      slam: "The floor opens in a ring of void",
      open: "Her sigil flickers and fades",
    },
  },
  {
    name: "Ironjaw the Unbroken",
    title: "Colossus Golem",
    lore: "Forged to end a siege. Nobody told it the war was over.",
    portrait: "/boss-ironjaw.svg",
    hp: 700,
    sweep: 40,
    slam: 60,
    pattern: ["slam", "slam", "open", "sweep", "slam"],
    enraged: ["sweep", "slam", "slam", "open"],
    tells: {
      sweep: "An iron arm scrapes sideways, sparking",
      slam: "Both fists rise above its head",
      open: "Its core vents steam and stalls",
    },
  },
  {
    name: "Sanguis, Lord of Blood",
    title: "Vampiric Noble",
    lore: "He offers every guest a toast. None has refused twice.",
    portrait: "/boss-sanguis.svg",
    hp: 760,
    sweep: 46,
    slam: 68,
    pattern: ["sweep", "sweep", "slam", "open", "slam", "sweep"],
    enraged: ["sweep", "slam", "sweep", "slam", "open"],
    tells: {
      sweep: "His rapier flashes in a quick arc",
      slam: "A tide of blood wells behind him",
      open: "He pauses to savour his cup",
    },
  },
  {
    name: "Aethelred, The Soul Devourer",
    title: "Eldritch God-King",
    lore: "The crown at the end of the road. It has been waiting for you.",
    portrait: "/boss-aethelred.svg",
    hp: 950,
    sweep: 52,
    slam: 78,
    pattern: ["sweep", "slam", "slam", "sweep", "open", "slam", "sweep", "open"],
    enraged: ["slam", "sweep", "sweep", "slam", "sweep", "open"],
    tells: {
      sweep: "A pale scythe curves toward you",
      slam: "The sky itself begins to fall",
      open: "The stolen souls pull against him",
    },
  },
];
