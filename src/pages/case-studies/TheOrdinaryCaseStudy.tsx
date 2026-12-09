import { Navigation } from '../../components/Navigation';
import { Footer } from '../../components/Footer';
import { CaseStudyHero } from '../../components/case-study/CaseStudyHero';
import { FigureWithCaption } from '../../components/case-study/FigureWithCaption';
import { MobileTOC } from '../../components/case-study/MobileTOC';
import { StickyTOC } from '../../components/case-study/StickyTOC';
import alphaArbutin from '../../assets/the-ordinary/alpha-arbutin.jpg';
import concernLabels from '../../assets/the-ordinary/concern-labels.png';
import routineModule from '../../assets/the-ordinary/routine-module.png';
import './the-ordinary.css';

const slides = 'https://www.figma.com/slides/pTRaOm5k5dqU8Y1BQyayCN';
const productPage = 'https://theordinary.com/en-us/alpha-arbutin-2-ha-serum-100401.html/';
const tocItems = [
  { id: 'overview', label: 'Overview' },
  { id: 'search', label: 'Why dark spots' },
  { id: 'walkthrough', label: 'Site walkthrough' },
  { id: 'recommendation', label: 'Product-page recommendation' },
  { id: 'after-checkout', label: 'After checkout' },
];

export function TheOrdinaryCaseStudy() {
  return (
    <div className="case-study-page ordinary-case-study min-h-screen bg-[var(--ds-bg-page)]">
      <Navigation />
      <main>
        <CaseStudyHero
          title="The $11.50 Landing Page"
          description="How I traced a dark-spots search through The Ordinary’s site and proposed bringing an existing skincare routine to the page where shoppers land."
          mediaType="image"
          mediaSrc={alphaArbutin}
          mediaAlt="The Ordinary Alpha Arbutin 2% + HA, 30 mL dropper bottle"
          visitLink={{ href: slides, label: 'View final presentation' }}
          tags={[
            { label: 'Digital Analytics', variant: 'primary' },
            { label: 'E-commerce' },
            { label: 'UX Research' },
          ]}
        />

        <MobileTOC items={tocItems} />
        <div className="px-4 pb-32 sm:px-6 md:px-12 lg:px-16">
          <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-12 lg:grid-cols-[280px_1fr]">
            <aside className="hidden lg:block">
              <div className="ordinary-toc">
                <StickyTOC items={tocItems} isFixed />
              </div>
            </aside>

            <article className="case-study-content-wrapper min-w-0">
              <section id="overview" className="funfit-section">
                <h2 className="funfit-section-title funfit-section-title--overview">Overview</h2>
                <dl className="funfit-overview-meta-card ordinary-project-meta">
                  <div>
                    <dt className="funfit-meta-heading">My role</dt>
                    <dd className="funfit-meta-text">Shanshan Lai. Site walkthrough and product discovery analysis. I presented slides 9, 11 and 15.</dd>
                  </div>
                  <div>
                    <dt className="funfit-meta-heading">Project</dt>
                    <dd className="funfit-meta-text">The Ordinary, Pratt Institute Digital Analytics (INFO-685), Fall 2026</dd>
                  </div>
                </dl>
                <p className="funfit-meta-text">
                  Say you search “how to fade dark spots” and land on The Ordinary’s Alpha Arbutin 2% + HA.
                  The bottle costs $11.50. You can tell what it’s for, but you still have to figure out where it goes in your morning routine.
                  I used that moment to look at how The Ordinary helps someone move from a skin concern to a purchase.
                </p>
                <p className="ordinary-credit">
                  Product photography from <a href={productPage}>The Ordinary</a>.
                </p>
              </section>

              <section id="search" className="funfit-section ordinary-prose">
                <h2 className="funfit-section-title funfit-section-title--standard">Why we started with dark spots</h2>
                <p className="funfit-meta-text">
                  Our five-person team looked at how The Ordinary could turn the questions people ask about skincare into a way to find products,
                  build a routine and come back. We used Semrush to look at search intent and competitors, Similarweb to compare traffic sources,
                  and a site walkthrough to see what happened after someone landed.
                </p>
                <p className="funfit-meta-text">
                  In our November 29, 2026 U.S. desktop Semrush snapshot, informational queries accounted for an estimated
                  <strong> 56% of organic traffic</strong>. Transactional queries accounted for about <strong>10%</strong>.
                  The broader dark-spots keyword set represented an estimated <strong>347,000 monthly searches</strong>.
                </p>
                <p className="funfit-meta-text">
                  Our team proposed The Ordinary Academy, a set of guides organized around skin concerns, backed by technical search fixes and short
                  educational content on social. I picked up the journey from there. Once a shopper arrived with one of those questions,
                  could they find a routine and see what to buy?
                </p>
              </section>

              <section id="walkthrough" className="funfit-section ordinary-prose">
                <h2 className="funfit-section-title funfit-section-title--standard">I followed one concern through three screens</h2>
                <p className="funfit-meta-text">
                  During our November 30–December 1 walkthrough, I traced dark spots through the Beginner’s Guide, the product filter and the
                  Regimen Builder. The guide used “Uneven Skin Tone &amp; Dullness,” the filter used “Uneven Skin Tone,” and the builder used
                  “Uneven Tone.” The builder also mentioned dark spots under “Early Aging.” None of the six homepage concern tiles we audited named
                  dark spots or acne scars.
                </p>
                <FigureWithCaption
                  src={concernLabels}
                  alt="Slide 9 compares the three labels and shows that none of the six homepage concern tiles named dark spots or acne scars."
                  caption="The same concern had three labels. Final presentation, slide 9."
                />
                <p className="funfit-meta-text">
                  Each label made sense on its own. The problem showed up when I moved between screens. A shopper had to decide whether those terms
                  meant the same thing before they could compare products. I showed that handoff on slide 9. Our team recommended one shared label
                  across the guide, filter and quiz, with a clear route into the Regimen Builder.
                </p>
              </section>

              <section id="recommendation" className="funfit-section ordinary-prose">
                <h2 className="funfit-section-title funfit-section-title--standard">The button was already there</h2>
                <p className="funfit-meta-text">
                  Our early idea was to let shoppers add a full routine in one click. During the walkthrough, we found that the Beginner’s Guide
                  already offered that option. The Alpha Arbutin page had a single-product add-to-cart button, a link to the Regimen Builder and a
                  compatibility tool. The same four-step dark-spots routine was missing from that page.
                </p>
                <p className="funfit-meta-text">
                  The landing-page data made the placement matter. The homepage accounted for just <strong>25.5%</strong> of estimated organic traffic
                  in the same Semrush snapshot. A search could take someone directly to a product page, so putting the routine on the homepage would
                  only help visitors who passed through it.
                </p>
                <p className="funfit-meta-text">
                  On slide 11, I presented a “Complete your Dark Spots routine” module for the Alpha Arbutin page. It showed the four steps in order.
                  Prep with a cleanser, treat with the serum, seal with moisturizer and protect with SPF. A shopper could still buy the
                  <strong> $11.50 serum</strong> or add the <strong>$47.90 set of four products</strong>. These were the prices in our audit.
                </p>
                <FigureWithCaption
                  src={routineModule}
                  alt="Slide 11 adds four products to the proposed routine: $6.60 cleanser, $11.50 serum, $10.80 moisturizer and $19.00 SPF, totaling $47.90."
                  caption="Proposed product-page module with the routine steps and a single add-regimen button. Final presentation, slide 11."
                />
                <p className="funfit-meta-text">
                  The first test I’d run is an A/B test on the Alpha Arbutin page. I’d measure how often shoppers add the full routine and what happens
                  to average order value. I’d also watch single-product add-to-cart to see whether the module makes it harder to buy just the serum.
                </p>
              </section>

              <section id="after-checkout" className="funfit-section ordinary-prose">
                <h2 className="funfit-section-title funfit-section-title--standard">The morning after checkout</h2>
                <p className="funfit-meta-text">
                  On slide 15, I closed my part of the presentation with the team’s post-purchase proposal. A day-two email would show how to layer
                  the products. A week-four check-in would explain what to expect, and a reminder would arrive around the time the product was likely
                  to run out. For the shopper at the beginning of this story, the first email answers the question she had on the product page, right
                  when she’s ready to use what she bought.
                </p>
                <p className="funfit-meta-text">
                  Our team proposed measuring 90-day repeat purchase among first-time dark-spots buyers against a holdout group. The module and email
                  series were proposals. What I took away from the walkthrough was how much could change by moving an answer the site already had
                  to the page where someone needed it.
                </p>
                <div className="ordinary-sources">
                  <a href={slides + '?node-id=1-1713'}>Post-purchase proposal, slide 15</a>
                  <a href="https://theordinary.com/en-us/beginners-guide.html">The Ordinary’s Beginner’s Guide</a>
                </div>
              </section>
            </article>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
