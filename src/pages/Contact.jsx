import { instagramUrl } from '../utils'

export default function Contact() {
  return (
    <main>
      <section className="page-heading"><div className="container"><p className="eyebrow">Get in touch</p><h1>Contact</h1></div></section>
      <section className="section">
        <div className="container contact-grid">
          <div><p className="eyebrow">WhatsApp / phone</p><h2>8618906384</h2><p><a href="https://wa.me/918618906384" target="_blank" rel="noreferrer">WhatsApp 8618906384</a></p><p><a href="tel:+918088769366">8088769366</a></p></div>
          <div><p className="eyebrow">Email</p><h2><a href="mailto:shammisham888@gmail.com">shammisham888@gmail.com</a></h2></div>
          <div><p className="eyebrow">Location</p><h2>Udupi, Karnataka</h2></div>
          <div><p className="eyebrow">Instagram</p><h2><a href={instagramUrl} target="_blank" rel="noreferrer">@essence_of_earth_by_yasmin</a></h2></div>
        </div>
      </section>
      <section className="section policy-section">
        <div className="container policy-grid">
          <div><h2>Shipping</h2><p>Details coming soon</p></div>
          <div><h2>Returns</h2><p>Details coming soon</p></div>
        </div>
      </section>
    </main>
  )
}
