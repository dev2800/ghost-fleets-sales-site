import Link from 'next/link'

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>AI Voice Agents for Roofing Companies</h1>
          <p>
            24/7 inbound call handling, outbound follow-up, and appointment booking — 
            all powered by AI that sounds human and never misses a lead.
          </p>
          <Link href="#pricing" className="cta-button">
            Book a Demo
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2>What Ghost Fleets Does</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h3>📞 24/7 Inbound Handling</h3>
              <p>
                Never miss another call. Our AI answers instantly, qualifies leads, 
                and books appointments directly into your calendar.
              </p>
            </div>
            <div className="feature-card">
              <h3>🔄 Outbound Follow-Up</h3>
              <p>
                Automatically follow up with leads who didn&apos;t answer, requested 
                callbacks, or went cold. Stay top of mind without lifting a finger.
              </p>
            </div>
            <div className="feature-card">
              <h3>📅 Appointment Booking</h3>
              <p>
                Qualified leads get booked directly into your calendar with 
                confirmation texts, reminders, and rescheduling handled automatically.
              </p>
            </div>
            <div className="feature-card">
              <h3>🔗 CRM Integration</h3>
              <p>
                Works with your existing tools — GoHighLevel, JobNimbus, HubSpot, 
                and more. No switching costs, just better results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="pricing">
        <div className="container">
          <h2>Simple, Transparent Pricing</h2>
          <p className="pricing-subtitle">
            One setup fee. One monthly rate. No per-minute charges. No surprises.
          </p>
          <div className="pricing-cards">
            <div className="pricing-card featured">
              <h3>Ghost Fleets AI</h3>
              <div className="price">
                $2,000<span> setup</span>
              </div>
              <div className="price" style={{ fontSize: '2.5rem' }}>
                $497<span>/mo</span>
              </div>
              <ul>
                <li>✓ Unlimited inbound calls handled</li>
                <li>✓ Unlimited outbound follow-ups</li>
                <li>✓ Appointment booking automation</li>
                <li>✓ CRM integration</li>
                <li>✓ Custom AI voice trained on your business</li>
                <li>✓ Dedicated success manager</li>
                <li>✓ Real-time dashboard & call logs</li>
              </ul>
              <Link href="https://link.rapydventures.com/widget/booking/Zal9TYKnRh36XMISO6RO" className="cta-button">
                Book a Demo
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <div className="container">
          <h2>Trusted by Roofing Contractors</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <blockquote>
                &ldquo;We were missing 40% of our calls before Ghost Fleets. Now every lead gets 
                answered and we&apos;ve doubled our booked appointments.&rdquo;
              </blockquote>
              <div className="author">— Mike R.</div>
              <div className="company">Roofing Contractor, Houston TX</div>
            </div>
            <div className="testimonial-card">
              <blockquote>
                &ldquo;The AI sounds so real, customers don&apos;t even realize they&apos;re talking to 
                a machine. It handles objections better than some of my sales reps.&rdquo;
              </blockquote>
              <div className="author">— Sarah T.</div>
              <div className="company">Storm Restoration, Dallas TX</div>
            </div>
            <div className="testimonial-card">
              <blockquote>
                &ldquo;Setup was fast, and within a week we were capturing leads we would have 
                completely missed before. Worth every penny.&rdquo;
              </blockquote>
              <div className="author">— James K.</div>
              <div className="company">Residential Roofing, Phoenix AZ</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="hero" style={{ minHeight: '50vh' }}>
        <div className="hero-content">
          <h1>Ready to Stop Missing Calls?</h1>
          <p>
            Book a 30-minute demo and see how Ghost Fleets can 2x your appointment rate.
          </p>
          <Link href="https://link.rapydventures.com/widget/booking/Zal9TYKnRh36XMISO6RO" className="cta-button">
            Book Your Demo Now
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="container">
          <p>© 2026 Ghost Fleets. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}