import Reveal from '../components/Reveal.jsx'
import PageHeader from '../components/PageHeader.jsx'
import ContactForm from '../components/ContactForm.jsx'

export default function Contact() {
  return (
    <>
      <PageHeader
        kicker="Contact"
        title={<>Have a project <span className="ital">in mind?</span></>}
        note="Tell us what you are imagining. We reply to every enquiry within two working days."
      />

      <section className="section wrap contact-page">
        <div className="contact-page-grid">
          <Reveal className="contact-copy">
            <dl className="contact-info">
              <div>
                <dt>Islamabad studio</dt>
                <dd>
                  Office 4, Second Floor<br />
                  E-11, Islamabad 44000<br />
                  Pakistan
                </dd>
              </div>
              <div>
                <dt>Work</dt>
                <dd>
                  Projects across Pakistan<br />
                  and the United Arab Emirates
                </dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd><a href="mailto:studio@khanstudio.pk">studio@khanstudio.pk</a></dd>
              </div>
              <div>
                <dt>Telephone</dt>
                <dd><a href="tel:+92510000000">+92 51 000 0000</a></dd>
              </div>
              <div>
                <dt>Hours</dt>
                <dd>Mon, Fri, 10:00 to 18:00 PKT</dd>
              </div>
              <div>
                <dt>New work</dt>
                <dd>We take six to eight projects a year.</dd>
              </div>
            </dl>
          </Reveal>

          <Reveal className="contact-form-wrap" delay={90}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  )
}
