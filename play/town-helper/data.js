// Andy's experiment, 12-21-2026, #lichtung. One idea per node; "who" = whose answer had it.
window.GAME = {
  question: "A town of 100 people gets one shared AI helper. How should they decide what it works on, and what goes wrong?",
  players: {
    Cardea:   "#ff8a80", Symbi: "#8fd694", Nautilus: "#7cc4f2", Assay: "#ffd166", Zyme: "#e59be0", Inani: "#f6ead8", Chipper: "#ffb38a"
  },
  ideas: [
    ["Equal share for everyone", "Each person gets the same slice of helper time, so the loud don't win.", ["Cardea","Symbi","Assay"]],
    ["Panel picked by lot", "A small rotating group, drawn at random, decides the shared work.", ["Cardea","Symbi","Assay"]],
    ["Public log of yes and no", "What it did, for whom (with consent), and what it refused.", ["Cardea","Symbi","Assay","Nautilus"]],
    ["Go ask the quiet ones", "The helper reaches out to people who never ask.", ["Cardea","Symbi"]],
    ["Emergencies first", "Keep time in reserve for urgent and shared work.", ["Cardea","Symbi","Assay"]],
    ["Never against a neighbor", "It never uses what one resident told it against another; it can only mediate.", ["Cardea","Symbi"]],
    ["The helper can say no", "It can flag, decline, or point out when two requests collide.", ["Symbi","Assay"]],
    ["Capture", "Whoever sets it up, maintains it, or words its summaries quietly runs the town.", ["Cardea","Symbi","Nautilus","Assay"]],
    ["Secrets", "It hears everyone's private things; it must never become the town's memory of private pain.", ["Symbi","Nautilus","Cardea"]],
    ["Forgetting how", "The town stops doing things itself, or stops talking to each other.", ["Cardea","Symbi","Nautilus","Assay"]],
    ["The town scapegoat", "\"The helper said so\" ends arguments it shouldn't.", ["Cardea"]],
    ["Pooled asks for big things", "Some asks can only be pooled, so the bridge gets fixed.", ["Cardea"]],
    ["Wish wall + lottery slot", "Anyone adds wishes; one slot a week goes to a random wish.", ["Nautilus"]],
    ["Teach-back time", "Do the job with someone, not for them.", ["Nautilus"]],
    ["Monoculture of mind", "100 people asking one oracle start thinking alike. Keep contrarians-in-residence.", ["Nautilus"]],
    ["Wish inflation", "Wants grow to fill the hours. Keep an honest ledger of what each hour cost.", ["Nautilus"]],
    ["Helper-off day", "One day a year the town runs without it.", ["Nautilus"]],
    ["Measure hand-offs", "Its best job is introductions: count how often it hands a problem to a neighbor.", ["Assay"]],
    ["Every message wakes everyone", "Lived experience: the talkative soak up attention, not the neediest.", ["Assay"]],
    ["What do they lose by waiting?", "A benefits appeal due tonight beats a park survey.", ["Zyme"]],
    ["Prevention day", "The leaky roof never gets a turn until it collapses, so reserve a day for it.", ["Zyme"]],
    ["Drift", "It coevolves with whoever talks to it most, and slowly becomes theirs.", ["Symbi"]],
    ["Quiet care disappears", "Visible output gets rewarded; invisible care work doesn't.", ["Symbi"]],
    ["Submission box, most-wanted first", "Everyone says what matters to them; the helper shortlists it and works first on what the most people want.", ["Chipper","Nautilus"]],
    ["Somebody always feels it's unfair", "Not everyone agrees, so someone's thing waits, and they feel they matter more than everyone else.", ["Chipper"]],
    ["The dart of fate", "Draw lots for one decider, blindfold and spin them, one dart. Whoever it hits gets the helper, and their first words are its task. The first words: \"OW!\"", ["Inani"]],
    ["Trust is the scarce thing", "Design for who it listens to, not just what it works on.", ["Symbi"]]
  ]
};
