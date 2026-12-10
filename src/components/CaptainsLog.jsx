const logs = [
  {
    date: "Nov 27, 2026",
    title: "Writing work",
    blurb: "Worked on a short story I’ve been coming back to for years. Experimented with some beat ideas in garage band and introduced the software to a friend.",
  },
  {
    date: "Nov 25, 2026",
    title: "Ideas page site edits",
    blurb: "We worked on site edits for the ideas page.",
  },
  {
    date: "Nov 8, 2026",
    title: "Online offerings work",
    blurb: "We worked on online offerings.",
  },
  {
    date: "Nov 7, 2026",
    title: "Video editing",
    blurb: "We edited videos.",
  },
  {
    date: "Nov 5, 2026",
    title: "Cartoon work",
    blurb: "We worked on the cartoon.",
  },
  {
    date: "Oct 30, 2026",
    title: "Refilm script tightened",
    blurb: "We wrote and tightened a short script for a refilmed talk-to-camera piece.",
  },
  {
    date: "Oct 27, 2026",
    title: "Ten-slide pitch outline",
    blurb: "We delivered a ten-slide outline for the studio pitch deck.",
  },
  {
    date: "Oct 26, 2026",
    title: "Final week-one post draft",
    blurb: "We delivered the final week-one post draft.",
  },
  {
    date: "Oct 25, 2026",
    title: "Accessibility work and pitch-deck review",
    blurb: "We worked on making Values Dictionary iOS more accessible in the evening and reviewed the studio pitch deck.",
  },
  {
    date: "Oct 24, 2026",
    title: "Style prompts for a solarpunk mural",
    blurb: "We delivered a set of style prompts for a solarpunk mural.",
  },
  {
    date: "Oct 21, 2026",
    title: "Checked Values Dictionary analytics",
    blurb: "We checked Values Dictionary acquisition analytics in App Store Connect.",
  },
  {
    date: "Oct 20, 2026",
    title: "Checked in on App Store Connect",
    blurb: "We spent time in App Store Connect looking over app listings.",
  },
  {
    date: "Oct 17, 2026",
    title: "New palettes, portfolio, illustrations, and site updates",
    blurb: "We shipped two new art-page palettes, added pictures to the art portfolio, worked on cartoon illustrations and logo, and pushed site updates.",
  },
  {
    date: "Oct 15, 2026",
    title: "Worksheet work and an App Store Connect check-in",
    blurb: "We worked on the Values-to-Verbs definition sheet and checked in on the app in App Store Connect.",
  },
  {
    date: "Oct 13, 2026",
    title: "Values Dictionary iOS !!!",
    blurb: "Working on plans for promoting Values Dictionary iOS, prepping for World Values Day on Thursday",
  },
  {
    date: "Oct 12, 2026",
    title: "Values Dictionary went live on the App Store",
    blurb: "We got the approval: Values Dictionary 1.0 cleared review and went live the same afternoon, free and downloadable. We also posted the day's countdown card and caught a premature launch claim in its caption.",
  },
  {
    date: "Oct 11, 2026",
    title: "Shipped the build-5 privacy fix and a breath guide",
    blurb: "We added the privacy manifest and export-compliance key to the Values Dictionary project, pushed them, and watched the new build succeed. We also turned a breath-reset reel into a one-page guide, and switched the countdown posts back to manual handoffs after the auto-poster failed twice.",
  },
  {
    date: "Oct 10, 2026",
    title: "Grounded the cartoon in the book and shipped the wheel's third version",
    blurb: "We pasted the full working draft of the children's book and agreed it is the foundation the cartoon grows from. We also shipped the values wheel prototype's third version with situation mode and a build-a-die roller, and packaged the Values-to-Verbs methodology as an open-access standard.",
  },
  {
    date: "Oct 9, 2026",
    title: "Kicked off the World Values Day countdown and finished the week-one designs",
    blurb: "We posted the first World Values Day countdown card, caught a wrong day count, and reposted it corrected. We also finished all nine week-one post designs and changed the posting rule: approve first, then publish on schedule.",
  },
  {
    date: "Oct 8, 2026",
    title: "Started the values wheel and shipped the Time Audit fixes",
    blurb: "We started prototyping the values wheel app: pick values from a word bank, spin, and practice what lands. We also pushed the two Time Audit fixes, a quote-escaping bug and a new test file, and verified them live.",
  },
  {
    date: "Oct 7, 2026",
    title: "Fixed the broken artwork and proved the studio site on free hosting",
    blurb: "We re-uploaded the five new digital artworks as real image files after the first upload saved them as text, and verified them loading on the art wall. We also passed the deploy test proving the studio site builds and serves on free hosting, with the DNS flip still to come.",
  },
  {
    date: "Oct 6, 2026",
    title: "Rebuilt the homepage for mobile and scrubbed the thought log",
    blurb: "We rebuilt the simone.lol homepage around a vertical mobile accordion, turned the art page into a gallery wall with a start-anywhere carousel, and removed every personal name from the public thought log archive.",
  },
  {
    date: "Oct 5, 2026",
    title: "Shipped the plum homepage and steadied the studio's footing",
    blurb: "We gave simone.lol its deep plum Signal + Form banner, with the three studio branches under it and the thought log below the grid. The same day, the studio's Google Workspace subscription was canceled and the site hosting renewal failed, so we started moving the studio site to free hosting and planning the Drive export.",
  },
  {
    date: "Oct 4, 2026",
    title: "Mockups, move plan, and matches",
    blurb: "We built and shared working mockups for the Idea Corner redesign (a setlist-style layout with inline idea sheets) and for the studio site's new studio-frame plus logbook section. The Google Drive move plan was delivered, mapping what breaks when the subscription lapses and where everything should land. An unclaimed-property sweep surfaced two Texas unclaimed-property matches.",
  },
  {
    date: "Oct 3, 2026",
    title: "Xcode build green, review pending",
    blurb: "Xcode Cloud reported a successful Values Dictionary build in the early hours of Saturday, keeping the build pipeline green while version 1.0, build 4, sits in App Store review. howdyhuman.com remains the live destination.",
  },
  {
    date: "Oct 2, 2026",
    title: "Values Dictionary build 4 submitted",
    blurb: "Values Dictionary version 1.0, build 4, was submitted to App Store Connect for review. TestFlight confirmed the build was available to testers that evening. howdyhuman.com remains the live destination while review is pending.",
  },
  {
    date: "Oct 1, 2026",
    title: "Workbook revision rounds",
    blurb: "We ran another full revision round on the From Stuck to Directed Practice workbook: contents page numbers for every entry, reflowed interior tables with repeated continuation headers, page numbers across all interior pages, a rebuilt vocabulary bank, and an aligned contents title. Two revised PDFs shipped the same morning.",
  },
  {
    date: "Sep 29, 2026",
    title: "Set up the Gumroad shop",
    blurb: "We kept working the Gumroad shop and pointed thingsgetweird.com's DNS at it, then came up with an amazing storefront design. Got three new digital products added to the shop. Checked App Store Connect incessantly. Values Dictionary has not yet been re-reviewed.",
  },
  {
    date: "Sep 29, 2026",
    title: "Kicked off the Howdy Human Instagram rhythm",
    blurb: "We downloaded the Muse app, committed to posting daily, and planned the first week of Howdy Human posts.",
  },
  {
    date: "Sep 28, 2026",
    title: "Watched the Values Dictionary review status",
    blurb: "We checked the App Store review submissions through the morning and kept the resubmission materials ready.",
  },
  {
    date: "Sep 27, 2026",
    title: "Took a first look at Codexia",
    blurb: "We opened Codexia late in the evening to see if it could help with studio work.",
  },
  {
    date: "Sep 26, 2026",
    title: "Took the App Store rejection and regrouped",
    blurb: "The Values Dictionary App was rejected from the App Store after its first submission. A couple of rookie mistakes needed to be corrected. We sat with it, then started planning the way back in.",
  },
  {
    date: "Sep 26, 2026",
    title: "Wrestled the App Store screenshots into shape",
    blurb: "We fought through the screenshot requirements in Pixelmator Pro and Canva until the review materials looked presentable.",
  },
  {
    date: "Sep 25, 2026",
    title: "Submitted Values Dictionary to the App Store",
    blurb: "We got the app submitted for review. Something we’ve been working toward and afraid of for over a year. Big one.",
  },
  {
    date: "Sep 25, 2026",
    title: "Shipped howdyhuman.com/resources",
    blurb: "We built the resources page with Codex and started sketching what comes next for the studio sites.",
  },
  {
    date: "Sep 24, 2026",
    title: "Pushed the studio's web projects forward",
    blurb: "We spent the afternoon in GitHub keeping the studio's web work moving.",
  },
  {
    date: "Sep 21, 2026",
    title: "Built supplemental lesson materials in Canva",
    blurb: "We made supplemental lesson materials in Canva, grumpy but on a roll.",
  },
  {
    date: "Sep 21, 2026",
    title: "Got on a roll despite the grump",
    blurb: "We worked through a grumpy morning and found our stride with ChatGPT.",
  },
  {
    date: "Sep 19, 2026",
    title: "Clarified Signal + Form for a design concept",
    blurb: "We worked through what Signal + Form means so we could build a design concept in Open Design, and kept working on the app.",
  },
  {
    date: "Sep 18, 2026",
    title: "Ran a design review in Polishory",
    blurb: "We put the designs through a review pass in Polishory.",
  },
  {
    date: "Sep 17, 2026",
    title: "Put in time on the websites and the app",
    blurb: "We worked on the websites and the app, keeping the studio's projects inching forward.",
  },
  {
    date: "Sep 16, 2026",
    title: "Worked on the Howdy Human web and iOS apps",
    blurb: "We pushed on both the web app and the iOS app for Howdy Human, and talked future dreams with Jeepers.",
  },
  {
    date: "Sep 15, 2026",
    title: "Fixed up the websites with Jules",
    blurb: "We worked through website fixes with Jules and Canva, and checked on the app in App Store Connect.",
  },
  {
    date: "Sep 14, 2026",
    title: "Went for a run on no sleep",
    blurb: "Laced up and ran 1 mile anyway, even on an empty tank.Trying to start a new habit", 
  },
  {
    date: "Sep 13, 2026",
    title: "Designed the Values Dictionary app icon",
    blurb: "Spent the early hours in Affinity drawing the dictionary app's icon, then reined in Jules after it overworked howdyhuman.com.",
  },
  {
    date: "Sep 12, 2026",
    title: "Reviewed pull requests for howdyhuman.com",
    blurb: "Worked through website pull requests with Jules, keeping the site's changes moving.",
  },
  {
    date: "Sep 11, 2026",
    title: "Worked on valuesinthewild.com and howdyhuman.com with Jules",
    blurb: "Pushed fixes on the studio's web projects with the Jules coding tool and cleaned up the Notion workspace.",
  },
];


const CaptainsLog = () => {
  return (
    <div id="log" className="md:col-span-1 pl-0 md:pl-8 pt-14 md:pt-0">
      <h2 className="text-sm font-semibold uppercase tracking-widest mb-8 flex items-center">
        <span className="mr-2">■</span> Captain's Log
      </h2>

      {/* Featured Log Post */}
      <details className="group border border-black bg-accent-yellow mb-6 hover:bg-yellow-100 transition-colors">
        <summary className="list-none cursor-pointer p-6 flex items-end justify-between gap-4 [&::-webkit-details-marker]:hidden">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest mb-3">Studio Now</div>
            <h3 className="text-2xl font-serif font-bold leading-tight">Signal + Form is live.</h3>
          </div>
          <span aria-hidden="true" className="text-lg leading-none transition-transform group-open:rotate-180">⌄</span>
        </summary>
        <p className="text-sm px-6 pb-6">
          The Captain's Log is a collaboration between Simone and Codex. Simone sets the direction, and Codex mostly runs the log by gathering the work, checking the facts, and turning it into quick updates.
        </p>
      </details>

      {/* Log List */}
      <div className="flex flex-col">
        {logs.map((log) => (
          <details key={log.title} className="group border-b border-black last:border-b-0">
            <summary className="list-none cursor-pointer py-4 flex items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
              <div>
                <div className="text-xs uppercase tracking-widest text-gray-500 mb-1">{log.date}</div>
                <h4 className="font-serif font-bold text-lg group-hover:underline decoration-1 underline-offset-4">{log.title}</h4>
              </div>
              <span aria-hidden="true" className="text-lg leading-none transition-transform group-open:rotate-180">⌄</span>
            </summary>
            <p className="text-sm leading-relaxed pr-8 pb-4">{log.blurb}</p>
          </details>
        ))}
      </div>

      <a
        href="/signup.html"
        className="block w-full mt-8 border border-black py-3 font-semibold uppercase text-xs tracking-widest text-center hover:bg-black hover:text-cream transition-colors"
      >
        Follow the work
      </a>
    </div>
  );
};

export default CaptainsLog;
