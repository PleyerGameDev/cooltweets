/* =====================================================================
   CONFIG — EDIT THIS FILE TO CHANGE THE ACCOUNTS AND PICTURES
   ---------------------------------------------------------------------
   PICTURES:
   1. Put your image files in the "images" folder (next to index.html).
   2. Write the file name below, e.g.  avatar: "images/me.jpg"
   3. Leave it as ""  to show the letter / drawing instead.
   Any image works (.jpg .png .gif .webp). Square images look best
   for profile pictures. A wide image (about 1500 x 500) works best
   for the banner.
   You can also use a web link, e.g. "https://example.com/pic.png"
   ===================================================================== */

// ---------- The profile shown in the middle of the page ----------
const PROFILE = {
  name: "Quantum Gamers",
  handle: "Quantumgamers",            // without the @
  verified: true,                 // true = blue check, false = none
  avatar: "images/qgamer.jpg",                     // e.g. "images/profile.jpg"
  avatarLetter: "W",              // shown if there's no picture
  banner: "images/bannerz.jpg",                     // e.g. "images/banner.jpg"
  bannerText: "",        // text in the banner corner ("" to hide)
  bio: "The coolest quantum discussions",   // \n = new line
  website: "https://pleyergamedev.github.io/quantumgaming/",
  joined: "October 2009",
  following: 762,
  followers: 616400,
  tweetCount: 21000,
  followedBy: { name: "Elon Musk", avatar: "" },   // set name: "" to hide
};

// ---------- The account you're "logged in" as (bottom left) ----------
const ME = {
  name: "Twitter",
  handle: "Twitter",
  verified: true,
  avatar: "",                     // e.g. "images/me.jpg"
};

// ---------- "You might like" accounts ----------
// color = background behind the letter when there's no picture
const SUGGESTIONS = [
  { name: "OpenAI",     handle: "OpenAI",    verified: true, avatar: "", letter: "✺",  color: "#000000" },
  { name: "Reddit",     handle: "Reddit",    verified: true, avatar: "", letter: "👽", color: "#ff4500" },
  { name: "Jeff Bezos", handle: "JeffBezos", verified: true, avatar: "", letter: "JB", color: "#8a7f78" },
];

// ---------- The 6 pictures in the top-right grid ----------
// Leave "" to keep the drawn placeholder.
const MEDIA = ["images/1.jpg", "images/2.webp", "images/3.webp", "images/4.jpg", "images/5.png", "images/6.jpg"];

// ---------- "Trends for you" ----------
const TRENDS = [
  { category: "Politics · Trending",   name: "LeDiddy James running for president", tweets: "112K Tweets" },
  { category: "Gaming · Trending",     name: "Minecraft",    tweets: "6,991 Tweets" },
  { category: "Technology · Trending", name: "#OpenSourceStoleThat",  tweets: "48.2K Tweets" },
];

// ---------- Tweets on the profile ----------
// image = optional picture inside the tweet, e.g. "images/tweet1.jpg"
// card  = optional link preview (delete the line if you don't want one)
// Optional per-tweet author (leave out to use PROFILE):
//   name: "Someone", handle: "someone", avatar: "images/someone.jpg", verified: false
const TWEETS = [
  {
    pinned: true,
    date: "Feb 25",
    text: "Yo if reality is simply a wave of probabilities, does that mean we can never truly know anything🤔?",
    image: "images/pic1.jpg",
    replies: 312, retweets: 4200, likes: 15800,
  },
  {
    name: "Issac Newton",              // display name
    handle: "issacnewton",             // without the @
    avatar: "images/issac.jpg",      // profile picture for this post
    verified: true,                   // blue check on/off
    date: "Mar 1",
    replies: 120, retweets: 1800, likes: 9400,
    date: "Mar 1",
    text: "Give me exact position + velocity and I’ll predict the entire future of the universe light work fr",
  },
  {
    name: "Werner Heisenberg",              // display name
    handle: "wernerheisenberg",             // without the @
    avatar: "images/heis.jpg",      // profile picture for this post
    verified: true,                   // blue check on/off
    date: "Mar 1",
    replies: 120, retweets: 1800, likes: 9400,
    date: "Mar 1",
    text: "😂Absolute stupidity😂😂. Try measuring the exact position and exact momentum at the same time. Then you’ll see the more precise one gets, the blurrier the other is. Nature has a hard cap dog",
  },
  {
    name: "The Epistemic Combo",              // display name
    handle: "Kant_Bachelard_Club",             // without the @
    avatar: "images/kant.jpg",      // profile picture for this post
    verified: true,                   // blue check on/off
    date: "Mar 1",
    replies: 120, retweets: 1800, likes: 9400,
    date: "Mar 1",
    text: "Cmon this is just another example of an absolute epistemic barrier. Not just we haven't looked hard enough yet it's literally an impassable limit built into nature",
  },
  {
    name: "Hilgevoord Uffink",              // display name
    handle: "coolstanfordresearcher",             // without the @
    avatar: "images/someone.jpg",      // profile picture for this post
    verified: false,                   // blue check on/off
    date: "Mar 1",
    replies: 120, retweets: 1800, likes: 9400,
    date: "Mar 1",
    text: "Hold on first we gotta see how heisenberg originally saw it as an epistemic limit from measuring bouncing light off an electron and how it disturbs its momentum. On the flip slide, modern quantum mechanics says particles don't have exact simultaneous position & velocity before measurement either",
  },
  {
    name: "Issac Newton",              // display name
    handle: "issacnewton",             // without the @
    avatar: "images/issac.jpg",      // profile picture for this post
    verified: true,                   // blue check on/off
    date: "Mar 1",
    replies: 120, retweets: 1800, likes: 9400,
    date: "Mar 1",
    image: "images/speedgif.gif"
  },
  {
    name: "PlanckZoomDial",              // display name
    handle: "planckzoomdial",             // without the @
    avatar: "images/zoom.jpg",      // profile picture for this post
    verified: true,                   // blue check on/off
    date: "Mar 1",
    replies: 120, retweets: 1800, likes: 9400,
    date: "Mar 1",
    text: "Ever thought about why a heavy billiard ball looks like a crisp point while a tiny wave looks spread out? h=6.626 x 10^-34 J acts like a zoom dial and at a macro scale, the waviness basically vanishes. I built this brick by brick or wave by wave or equation by equation or",
  },
  {
    name: "Albert Einstein",              // display name
    handle: "alberteinstein",             // without the @
    avatar: "images/someone.jpg",      // profile picture for this post
    verified: true,                   // blue check on/off
    date: "Mar 1",
    replies: 120, retweets: 1800, likes: 9400,
    date: "Mar 1",
    text: "@WernerHeisenberg @PlanckZoomDial God does not play dice with the universe. There have to be missing elements of reality or hidden variables we don't see yet.",
  },
  {
    name: "John Bell",              // display name
    handle: "JohnBell_1964",             // without the @
    avatar: "images/john.jpg",      // profile picture for this post
    verified: true,                   // blue check on/off
    date: "Mar 1",
    replies: 120, retweets: 1800, likes: 9400,
    date: "Mar 1",
    text: "@AlbertEinstein Ran the theorem, and Clauser & Aspect ran the experiments. Local hidden variables are ruled out, there legit nothing. Classical predictability is cooked.",
  },
  {
    name: "J.E. Horvath",              // display name
    handle: "JEHorvath_USP",             // without the @
    avatar: "images/horvath.jpg",      // profile picture for this post
    verified: false,                   // blue check on/off
    date: "Mar 1",
    replies: 120, retweets: 1800, likes: 9400,
    date: "Mar 1",
    text: "@JohnBell_1964 True, that classical determinism from @IssacNewton time has crashed into an epistemic barrier but us humans aren't blind! We can still study nature indirectly through mathematical theory, statistical patterns, and macroscopic effects. The case isn't dead",
  },
  {
    name: "Issac Newton",              // display name
    handle: "issacnewton",             // without the @
    avatar: "images/issac.jpg",      // profile picture for this post
    verified: true,                   // blue check on/off
    date: "Mar 1",
    replies: 120, retweets: 1800, likes: 9400,
    date: "Mar 1",
    image: "images/whodis.gif"
  },
  {
    name: "Hilbert Space",              // display name
    handle: "Hilbertspace",             // without the @
    avatar: "images/hilbert.jpg",      // profile picture for this post
    verified: true,                   // blue check on/off
    date: "Mar 1",
    replies: 120, retweets: 1800, likes: 9400,
    date: "Mar 1",
    text: "@JEHorvath_USP Facts @IssacNewton jus mad salty. But to add on to you thing, instead of one fixed state before observation, a system lives in superposition as a unit vector in Hilbert space, with wave function mapping complex expansion coefficients to possible outcomes. I wonder if theres a rule for this 🤔🤨🤨🥸",
  },
  {
    name: "Max Born",              // display name
    handle: "BornRuleCoin",             // without the @
    avatar: "images/born.jpg",      // profile picture for this post
    verified: true,                   // blue check on/off
    date: "Mar 1",
    replies: 120, retweets: 1800, likes: 9400,
    date: "Mar 1",
    text: "@HilbertSpace_Psi I gotchu bro🤝 and here's an example on top of it. Think of a coin spinning on a table, it's a blur of heads and tails. Slap your hand down and it picks one real outcome. Square the expansion coefficient with Born's rule, (look at the picture below for the equation), and there you go, you got the odds. Just remember to run enough trials to see the statistical pattern absolutely lock in.",
    image: "images/eq.png"
  },
  {
    name: "The ZPE",              // display name
    handle: "zeropointenergy",             // without the @
    avatar: "images/zpe.png",      // profile picture for this post
    verified: true,                   // blue check on/off
    date: "Mar 1",
    replies: 120, retweets: 1800, likes: 9400,
    date: "Mar 1",
    text: "@BornRule_Coin Bro you are overcomplicating this way too much putting too much gahdam math. Lemme show you how a pro does it with zero-point energy. It keeps liquid helium from freezing at any temperature and stops electrons from collapsing into atomic nuclei. So literally solid matter and chemistry owe their life to it.😮",
  },
  {
    name: "Quantum Gamer",              // display name
    handle: "Quantumgamers",             // without the @
    avatar: "images/qgamer.jpg",      // profile picture for this post
    verified: true,                   // blue check on/off
    date: "Mar 1",
    replies: 120, retweets: 1800, likes: 9400,
    date: "Mar 1",
    text: "So do we know nothing if reality is probabilistic? Nah. Quantum uncertainty + Bell's theorem mighta killed rigid classical certainty but not human knowledge. Math + statistics + observation just upgraded knowing into a deeper probabilistic understanding of reality. Find the hidden link if you wanna see more 😁",
  },
];
