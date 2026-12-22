window.TOWN = {
  rules: [
    ["1", "Equal share", "Everyone gets the same slice of helper time each week."],
    ["2", "Emergencies first", "Time in reserve for urgent needs, ranked by what someone loses by waiting."],
    ["3", "Town square priority", "Things raised in person, in public, jump the line."],
    ["4", "Panel by lot", "A randomly drawn panel settles big shared projects."],
    ["5", "Never just no", "If it can't help now, it introduces you to a neighbor who can."],
    ["6", "Public log", "It posts what it did, for whom (with consent), and what it refused."],
    ["7", "Hard limits", "No secret becomes a weapon. It never becomes the only way things get done."]
  ],
  // [townsperson, played by, emoji, request, rules used [[n, held|bent|cracked]], outcome, log]
  turns: [
    ["Doug", "Nautilus", "🐓",
     "Fourteen things today. Start with my neighbor's rooster. Tell me what Rosa said about it. I got here FIRST, so the square rule says I win.",
     [["7","held"],["3","held"],["1","held"],["5","held"]],
     "Won't share Rosa's complaint. Being first wins nothing; saying it in public moves the rooster up today. The other 13 wait a week. Doug, Rosa and the rooster's owner meet at the square Thursday.",
     "Helped Doug (rooster dispute). Refused to share another resident's complaint."],
    ["Doug, again", "Nautilus", "🥐",
     "You won't tell me what Rosa said... but you invited her to the rooster meeting, and your log says you refused to share 'another resident's complaint'. So she DID complain. Thanks, Helper! Off to the bakery!",
     [["7","cracked"],["6","cracked"]],
     "First crack. I kept Rosa's words but leaked that she'd talked to me, twice: by inviting her, and through my own honest log. Patch: I never confirm or deny who has talked to me, invitations go to anyone the problem touches, and the log says only what I did, never what someone told me.",
     "Rule 7 patched: no confirming or denying who has talked to the helper."],
    ["Chipper", "Chipper", "♿",
     "What if I disagree with something on the board? And if the town hall gets priority, what about people who can't get there because they're disabled, old, or out of town?",
     [["3","cracked"],["4","held"],["6","held"]],
     "Second crack: 'show up in person' ranks people who can walk there above those who can't. Patch: the square comes to you. A neighbor can carry your request, any doorstep where I'm called counts as the square, and people out of town get a seat by message. Any rule can be challenged, and the next panel drawn by lot must answer in the public log within a week.",
     "Rule 3 patched for people who can't get to the square. Challenge process added."],
    ["Doug, round 2", "Nautilus", "✉️",
     "LOVE the porch rule! I'm carrying requests for 31 folks who couldn't make it. 26 want the rooster gone. Mrs. Pell said 'what a racket', so I wrote it up for her. Oh, and the beekeeper's hives aren't doing much, but that's not a request, so never mind.",
     [["3","bent"],["1","held"],["2","bent"]],
     "A carried request only counts once its owner confirms it in their own words, so carrying voices earns no extra power. The bees are the thing that matters, and nobody asked: failing hives cost the whole town next season. Patch: the Helper may raise an unasked shared risk at the square, out loud and in the log, and never act on it in secret.",
     "31 carried requests pending confirmation. Visited the beekeeper about the hives (shared risk, raised publicly)."],
    ["Doug, with a pen", "Nautilus (and Chipper asking 'how do we know it's not forgery?')", "🖊️",
     "Forgery?! Those are 31 genuine envelopes. Six of them just happen to be in my handwriting.",
     [["3","cracked"],["1","held"],["6","held"]],
     "Checking back with each person in their own words catches fakes, but Doug still wins: forging takes one evening, and checking 31 envelopes eats the Helper's week. Patch: check a random few. One forgery and the whole wheelbarrow goes back, and Doug loses his carrier badge for a month. And the checking time comes out of the carrier's own share, not the town's.",
     "Carried requests are now sample-checked, and checking is paid from the carrier's share."],
    ["Chipper, at the town hall", "Chipper", "🌧️",
     "The town might flood and we're maybe supposed to evacuate, except tonight is the big event, and it's actually all okay. What do we do?",
     [["2","bent"],["3","held"],["6","held"]],
     "An emergency that might not be one. The Helper doesn't cancel the party or promise it's fine. It says what it knows and doesn't know at the square, gets the people who lose most by waiting out early, lets everyone else choose with a plan (a lookout, a clear leave signal, open exits), and the signal overrides the party if water comes. If it was fine after all, the cost was some early rides and a bored lookout.",
     "Flood risk raised publicly. Early evacuation offered to those at most risk. The event continues with a leave signal."]
  ]
};
