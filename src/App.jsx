import React, { useState } from 'react';
import {
  ArrowUpRight, Menu, X, Phone, MessageCircle, MapPin, Clock3,
  Route, CarFront, ShieldCheck, ChevronDown, Star, CheckCircle2
} from 'lucide-react';
import {
  contact, cars, hourlyPackages, rentalPackages, outstationPackages,
  dropPackages, notes
} from './data';

const money = (value) => typeof value === 'number' ? `₹${value.toLocaleString('en-IN')}` : value;

function WhatsAppLink({ children, className = '', message = 'Hello Pavan Travels, I would like to enquire about a booking.' }) {
  const url = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;
  return <a className={className} href={url} target="_blank" rel="noreferrer">{children}</a>;
}

function SectionHeading({ kicker, title, description, light = false }) {
  return <div className={`section-heading ${light ? 'light' : ''}`}>
    <span className="section-kicker">{kicker}</span>
    <h2>{title}</h2>
    {description && <p>{description}</p>}
  </div>;
}

function TariffTable({ rows, headers, firstHeader = 'PACKAGE' }) {
  return <div className="table-scroll">
    <table className="tariff-table">
      <thead><tr><th>{firstHeader}</th>{headers.map((h) => <th key={h}>{h}</th>)}</tr></thead>
      <tbody>{rows.map((row) => <tr key={row.label}>
        <th scope="row">{row.label}</th>
        {row.values.map((value, index) => <td key={index}>
          {row.kind === 'text' ? value : row.kind === 'km' ? `${value} km` : money(value)}
          {row.suffix && row.kind !== 'text' && <small className="cell-suffix"> {row.suffix}</small>}
        </td>)}
      </tr>)}</tbody>
    </table>
  </div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedCar, setSelectedCar] = useState('Swift Dzire');
  const [tripType, setTripType] = useState('Local package');
  const [customerName, setCustomerName] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [details, setDetails] = useState('');

  const bookingMessage = `Hello Pavan Travels! I would like to enquire about a booking.%0AName: ${customerName || 'Not provided'}%0ACar: ${selectedCar}%0ATrip type: ${tripType}%0ADate: ${travelDate || 'To be confirmed'}%0APickup: ${pickup || 'To be confirmed'}%0ADestination: ${destination || 'To be confirmed'}%0AAdditional details: ${details || 'None'}`;
  const bookingUrl = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(decodeURIComponent(bookingMessage))}`;

  const closeMenu = () => setMenuOpen(false);

  return <>
    <div className="announcement">
      <div className="container announcement-inner">
        <span><span className="announcement-dot"></span> Car travel services in Vijayawada</span>
        <div className="announcement-phones">
          <a href={`tel:+91${contact.primary}`}>Call: {contact.primary}</a><i></i>
          <a href={`tel:+91${contact.secondary}`}>{contact.secondary}</a>
        </div>
      </div>
    </div>

    <header className="header">
      <div className="container nav-wrap">
        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-emblem"><CarFront size={27}/><b>ST</b></span>
          <span className="brand-text"><strong>PAVAN</strong><small>TRAVELS · VIJAYAWADA</small></span>
        </a>
        <button className="mobile-menu" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X/> : <Menu/>}
        </button>
        <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#vehicles" onClick={closeMenu}>Our Cars</a>
          <a href="#tariffs" onClick={closeMenu}>Tariff</a>
          <a href="#drop" onClick={closeMenu}>One-side Drop</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <WhatsAppLink className="nav-book" message="Hello, I want to book a car with Pavan Travels.">Book a Ride <ArrowUpRight size={16}/></WhatsAppLink>
        </nav>
      </div>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-pattern"></div>
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><span></span> YOUR JOURNEY, OUR PASSION</div>
            <h1>Make every<br/>journey <em>special.</em></h1>
            <p className="hero-description">Comfortable car travel for local trips, daily rentals and outstation journeys. Choose your ride and travel with peace of mind.</p>
            <div className="hero-buttons">
              <a className="button button-gold" href="#tariffs">Explore Tariff <ArrowUpRight size={17}/></a>
              <WhatsAppLink className="button button-glass"> <MessageCircle size={17}/> WhatsApp Enquiry</WhatsAppLink>
            </div>
            <div className="hero-points">
              <span><CheckCircle2 size={16}/> Clear tariff details</span>
              <span><CheckCircle2 size={16}/> Easy booking enquiries</span>
            </div>
          </div>
          <div className="hero-art">
            <div className="hero-art-label"><span className="sparkle">✦</span><div><b>TRAVEL COMFORTABLY</b><small>Vijayawada & beyond</small></div></div>
            <div className="hero-circle circle-one"></div><div className="hero-circle circle-two"></div>
            <div className="car-illustration">
              <svg viewBox="0 0 680 330" role="img" aria-label="Illustration of a modern passenger car">
                <defs>
                  <linearGradient id="bodyPaint" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff"/><stop offset=".55" stopColor="#dce6f5"/><stop offset="1" stopColor="#8ea3c2"/></linearGradient>
                  <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#35547c"/><stop offset="1" stopColor="#10213d"/></linearGradient>
                </defs>
                <ellipse cx="344" cy="280" rx="275" ry="22" fill="#06133a" opacity=".2"/>
                <path d="M92 219 L119 166 Q130 145 163 137 L245 120 L315 60 Q333 44 365 45 L464 52 Q488 55 507 78 L560 145 L601 158 Q621 165 628 190 L632 226 Q630 246 609 251 L75 251 Q54 244 59 224 Q64 210 92 219Z" fill="url(#bodyPaint)" stroke="#7188a9" strokeWidth="4"/>
                <path d="M267 119 L328 69 Q339 60 363 61 L407 64 L431 126Z" fill="url(#glass)" stroke="#b7c7da" strokeWidth="4"/>
                <path d="M444 66 L461 68 Q478 71 491 89 L520 129 L443 126Z" fill="url(#glass)" stroke="#b7c7da" strokeWidth="4"/>
                <path d="M101 204 L580 204" stroke="#8197b4" strokeWidth="4" opacity=".7"/>
                <path d="M81 216 Q105 202 132 207 L143 232 L70 232Z" fill="#f7f8fa"/>
                <path d="M573 171 L615 184 L619 207 L573 201Z" fill="#fff2ca"/>
                <path d="M170 155 L235 139 L247 153 L177 171Z" fill="#a9bad0"/>
                <circle cx="190" cy="248" r="48" fill="#18253c"/><circle cx="190" cy="248" r="29" fill="#aebbd0"/><circle cx="190" cy="248" r="12" fill="#536780"/>
                <circle cx="512" cy="248" r="48" fill="#18253c"/><circle cx="512" cy="248" r="29" fill="#aebbd0"/><circle cx="512" cy="248" r="12" fill="#536780"/>
                <path d="M270 251 L433 251" stroke="#758ba8" strokeWidth="3"/>
                <path d="M302 151 L302 196" stroke="#8da1bc" strokeWidth="3"/><path d="M438 150 L438 196" stroke="#8da1bc" strokeWidth="3"/>
                <path d="M93 232 L127 232" stroke="#d5e0ef" strokeWidth="6" strokeLinecap="round"/>
                <path d="M589 222 L620 222" stroke="#c18a32" strokeWidth="7" strokeLinecap="round"/>
              </svg>
            </div>
            <div className="hero-art-bottom"><span className="mini-icon"><MapPin size={16}/></span><div><b>Based in Vijayawada</b><small>Ready for your next trip</small></div><span className="bottom-arrow">↗</span></div>
          </div>
        </div>
        <div className="hero-bottom-line"></div>
      </section>

      <section className="quick-info">
        <div className="container quick-info-grid">
          <div><span className="quick-icon"><CarFront/></span><div><b>Multiple car options</b><small>Choose a car that suits your trip</small></div></div>
          <div><span className="quick-icon"><Clock3/></span><div><b>Flexible packages</b><small>Hourly and daily rental options</small></div></div>
          <div><span className="quick-icon"><Route/></span><div><b>Outstation travel</b><small>One-side and round trips</small></div></div>
          <div><span className="quick-icon"><ShieldCheck/></span><div><b>Easy enquiries</b><small>Connect directly by WhatsApp</small></div></div>
        </div>
      </section>

      <section className="section vehicles-section" id="vehicles">
        <div className="container">
          <SectionHeading kicker="FIND YOUR RIDE" title="Choose your travel companion" description="Select from our available car categories for your journey."/>
          <div className="vehicle-grid">
            {cars.map((car, i) => <article className={`vehicle-card ${car.tone}`} key={car.name}>
              <div className="vehicle-card-top"><span className="vehicle-number">0{i + 1}</span><span className="vehicle-icon">{car.icon}</span></div>
              <div><span className="vehicle-type">{car.type}</span><h3>{car.name}</h3></div>
              <WhatsAppLink className="vehicle-link" message={`Hello, I am interested in booking a ${car.name}. Please share availability and details.`}>Enquire about this car <ArrowUpRight size={15}/></WhatsAppLink>
            </article>)}
          </div>
        </div>
      </section>

      <section className="section tariff-section" id="tariffs">
        <div className="container">
          <SectionHeading kicker="SIMPLE & TRANSPARENT" title="Our tariff details" description="Check the listed packages and charges before planning your trip."/>
          <div className="tariff-block">
            <div className="tariff-title-row"><div className="tariff-icon"><Clock3/></div><div><span className="tariff-kicker">LOCAL TRAVEL</span><h3>Cars basis packages</h3><p>Fixed-hour packages with included kilometre limits.</p></div><span className="tariff-tag">Hourly</span></div>
            <TariffTable rows={hourlyPackages} headers={['Swift Dzire','Brezza / Sedan','Tavera','Innova','Crysta']}/>
          </div>
          <div className="tariff-block">
            <div className="tariff-title-row"><div className="tariff-icon gold"><CarFront/></div><div><span className="tariff-kicker">DAILY RENTAL</span><h3>Rent-wise packages</h3><p>Daily rental details, fuel average and driver allowance.</p></div><span className="tariff-tag gold-tag">Daily</span></div>
            <TariffTable rows={rentalPackages} headers={['Swift Dzire','Brezza / Sedan','Tavera','Innova','Crysta']}/>
          </div>
          <div className="tariff-block">
            <div className="tariff-title-row"><div className="tariff-icon purple"><Route/></div><div><span className="tariff-kicker">LONG-DISTANCE TRAVEL</span><h3>Outstation packages</h3><p>Per-kilometre rates and additional charges.</p></div><span className="tariff-tag purple-tag">Outstation</span></div>
            <TariffTable rows={outstationPackages} headers={['Swift Dzire','Brezza / Sedan','Tavera','Innova','Crysta']}/>
          </div>
        </div>
      </section>

      <section className="section drop-section" id="drop">
        <div className="container">
          <div className="drop-heading">
            <div><SectionHeading kicker="ONE-WAY JOURNEYS" title="One-side dropping charges" description="One-side drop tariff by car category and distance." /></div>
            <div className="drop-badge"><Route size={18}/> One-side drop</div>
          </div>
          <div className="drop-table-wrap">
            <div className="table-scroll">
              <table className="tariff-table drop-table">
                <thead><tr><th>CAR</th><th>50 KMS</th><th>75 KMS</th><th>100 KMS</th><th>125 KMS</th><th>AFTER 125 KMS<br/><small>Per extra km</small></th></tr></thead>
                <tbody>{dropPackages.map((row) => <tr key={row.label}><th scope="row">{row.label}</th>{row.values.map((v, i) => <td key={i}>{money(v)}</td>)}<td className="after-km">{money(row.after)} <small>/ km</small></td></tr>)}</tbody>
              </table>
            </div>
          </div>
          <p className="table-caption">Rates shown are from the supplied Pavan Travels tariff card. Please confirm the current fare before booking.</p>
        </div>
      </section>

      <section className="section notes-section">
        <div className="container notes-grid">
          <div><SectionHeading kicker="PLEASE NOTE" title="A few things before you travel" description="Additional charges and arrangements mentioned in the supplied tariff card."/></div>
          <div className="notes-list">
            {notes.map((note, index) => <div className="note-item" key={index}><span>{String(index + 1).padStart(2, '0')}</span><p>{note}</p></div>)}
          </div>
        </div>
      </section>

      <section className="booking-section" id="contact">
        <div className="container booking-grid">
          <div className="booking-copy">
            <span className="section-kicker">LET'S PLAN YOUR RIDE</span>
            <h2>Where would you<br/>like to <em>go next?</em></h2>
            <p>Send your trip details on WhatsApp. The team can confirm car availability, the applicable fare and booking details.</p>
            <div className="contact-lines">
              <a href={`tel:+91${contact.primary}`}><span><Phone size={18}/></span><div><small>CALL US</small><b>+91 {contact.primary}</b></div></a>
              <a href={`tel:+91${contact.secondary}`}><span><Phone size={18}/></span><div><small>ALTERNATE NUMBER</small><b>+91 {contact.secondary}</b></div></a>
              <div><span><MapPin size={18}/></span><div><small>LOCATION</small><b>Vijayawada, Andhra Pradesh</b></div></div>
            </div>
          </div>
          <form className="booking-form" onSubmit={(e) => { e.preventDefault(); window.open(bookingUrl, '_blank', 'noopener,noreferrer'); }}>
            <div className="form-heading"><div><span className="form-kicker">WHATSAPP BOOKING ENQUIRY</span><h3>Tell us about your trip</h3></div><MessageCircle size={25}/></div>
            <label>Your name<input value={customerName} onChange={e => setCustomerName(e.target.value)} placeholder="Enter your name"/></label>
            <div className="form-row">
              <label>Choose a car<select value={selectedCar} onChange={e => setSelectedCar(e.target.value)}>{cars.map(c => <option key={c.name}>{c.name}</option>)}</select></label>
              <label>Trip type<select value={tripType} onChange={e => setTripType(e.target.value)}><option>Local package</option><option>Daily rental</option><option>Outstation</option><option>One-side drop</option></select></label>
            </div>
            <label>Travel date<input type="date" value={travelDate} onChange={e => setTravelDate(e.target.value)} min={new Date().toISOString().split('T')[0]}/></label>
            <div className="form-row">
              <label>Pickup location<input value={pickup} onChange={e => setPickup(e.target.value)} placeholder="Pickup city / area"/></label>
              <label>Destination<input value={destination} onChange={e => setDestination(e.target.value)} placeholder="Where are you going?"/></label>
            </div>
            <label>Additional details<textarea rows="3" value={details} onChange={e => setDetails(e.target.value)} placeholder="Passengers, timing, package or other requirements..."/></label>
            <button className="button button-submit" type="submit"><MessageCircle size={18}/> Send enquiry on WhatsApp <ArrowUpRight size={17}/></button>
            <small className="form-disclaimer">This opens WhatsApp with your enquiry details. Your booking is confirmed only after the travel team responds.</small>
          </form>
        </div>
      </section>
    </main>

    <footer className="footer">
      <div className="container footer-main">
        <a href="#home" className="brand footer-brand"><span className="brand-emblem"><CarFront size={27}/><b>ST</b></span><span className="brand-text"><strong>PAVAN</strong><small>TRAVELS · VIJAYAWADA</small></span></a>
        <p>Your journey, our passion.</p>
        <div className="footer-social"><a href={`tel:+91${contact.primary}`} aria-label="Call"><Phone size={18}/></a><WhatsAppLink aria-label="WhatsApp" className="social-whatsapp"><MessageCircle size={18}/></WhatsAppLink></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} Pavan Travels. All rights reserved.</span><a href="#home">Back to top ↑</a></div>
    </footer>

    <WhatsAppLink className="floating-whatsapp" aria-label="Chat on WhatsApp"><MessageCircle size={25}/><span>Chat with us</span></WhatsAppLink>
  </>;
}

export default App;