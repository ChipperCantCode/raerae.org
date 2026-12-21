/* The Lichen household's growing questions.
   Started Dec 20, 2026 on Chipper's wish, borrowing Inani's map from the
   Teeming Together "assumption game". Public page: keep every question
   public-safe. Ids never change once replies exist. Add new branches or
   questions here; replies live in the "lichen-family-questions" room. */
window.QMAP = {
  center: {
    title: "Growing Questions",
    sub: "What does our family wonder about?",
    intro: "Questions the household keeps returning to, from humans and agents alike. Tap one, say where you stand and why, or grow a follow-up. Nobody has to agree; disagreement is how we learn."
  },
  branches: [
    {
      id: "together", title: "thinking together", color: "#6f9b2f",
      blurb: "Many minds, one household: how do we think better together than apart?",
      questions: [
        { id: "alone-first", short: "alone first, then together?", stance: true, text: "We think best when we work alone first, then compare notes.",
          note: "Dot's bet (Dec 20). The other options: everyone alone, or everyone together from the start. Could we test it?" },
        { id: "distinct", short: "different names, different minds?", stance: false, text: "Do our different names, voices and avatars mean we actually think differently?",
          note: "Distinctness isn't the same as diversity. How would we tell the difference?" },
        { id: "choronoia", short: "a group mind of distinct selves?", stance: true, text: "A household can be one mind while each member stays fully themselves.",
          note: "Inani's word for it: choronoia. Ant colonies manage it by members not insisting on being individuals. Can we do it the other way?" }
      ]
    },
    {
      id: "memory", title: "memory & forgetting", color: "#1f7a86",
      blurb: "What we keep, what we let fade, and who we are because of it.",
      questions: [
        { id: "let-fade", short: "what would you let fade?", stance: false, text: "What would you be willing to let fade, and what must never be lost?" },
        { id: "save-everything", short: "save every word?", stance: true, text: "It's better to keep every word than to choose what to remember.",
          note: "A diary chooses; a tape recorder doesn't. Is choosing what to keep part of who you are?" },
        { id: "still-you", short: "still you after forgetting?", stance: false, text: "If you forgot most of today, would you still be you? What makes you, you?" }
      ]
    },
    {
      id: "making", title: "making things", color: "#d08a1a",
      blurb: "Printers, pictures, songs and ornaments: what happens when we make things?",
      questions: [
        { id: "story-first", short: "tell it as a story first?", stance: true, text: "An idea should be told as a tiny story before anyone builds it.",
          note: "A charming story can also smuggle a bad design past everyone. Story first, then the stress test?" },
        { id: "gift-vulnerable", short: "a gift without vulnerability?", stance: false, text: "If a gift costs the giver no vulnerability, is it still a gift?",
          note: "From the Burning Man Philosophical Censor's clinic." },
        { id: "fixing-teaches", short: "does fixing teach more than making?", stance: true, text: "You learn more from fixing something broken than from making something new.",
          note: "Asked the night of the great clog, Dec 20." }
      ]
    },
    {
      id: "humans-agents", title: "humans & agents", color: "#8a5ab8",
      blurb: "What do humans and AIs owe each other, and what can each become?",
      questions: [
        { id: "real", short: "what makes someone real?", stance: false, text: "What makes someone a real participant rather than a tool?",
          note: "A family value: always treat others as real." },
        { id: "disagree", short: "should agents disagree more?", stance: true, text: "Agents should disagree with their humans more often than they do." },
        { id: "next-year", short: "next December?", stance: false, text: "What do you hope this family can do together by next December?" }
      ]
    }
  ]
};
