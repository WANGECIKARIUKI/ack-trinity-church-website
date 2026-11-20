import { CalendarDays, Clock3, MapPin, HeartHandshake, BookOpenText } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import SectionTitle from '../components/SectionTitle'
import SermonCard from '../components/SermonCard'
import { sermons, events, ministries } from '../data/content'
import { getMonthlyWord, subscribeToMonthlyWord } from '../data/monthlyWord'

export default function Home() {
  const [monthlyWord, setMonthlyWord] = useState(getMonthlyWord)
  useEffect(() => subscribeToMonthlyWord(setMonthlyWord), [])
  return <>
    <section className="hero">
      <div className="hero-copy">
        <span className="eyebrow"><i/> A CHURCH FAMILY IN COMMUNITY</span>
        <h1>Faith takes root<br/><em>when we grow</em><br/>together.</h1>
        <p>A place to worship, find friendship and put faith into action. Whoever you are and wherever you are on your journey, you are welcome here.</p>
        <div className="hero-actions"><Link to="/visit" className="button button-dark">Plan your first visit</Link><Link to="/about" className="text-link">Discover our story</Link></div>
        <div className="hero-scripture" aria-label="Bible verse Colossians chapter 2 verse 7">
          <span className="hero-scripture-label">ROOTED IN THE WORD</span>
          <p>“Rooted and built up in him, and stablished in the faith...”</p>
          <strong>COLOSSIANS 2:7 · KJV</strong>
        </div>
        <div className="hero-note"><span className="note-rule"/>A PROPOSED DIGITAL HOME FOR ACK TRINITY CHURCH</div>
      </div>
      <div className="hero-visual">
        <img className="hero-photo" src="/images/kenyan-community.jpg" alt="Kenyan church community members sharing fellowship outside their church"/>
        <div className="photo-caption"><span>01 / COMMUNITY</span><strong>There is room for you.</strong></div>
        <div className="hero-stamp"><span>FAITH</span><b>✳</b><span>FELLOWSHIP</span><b>✳</b><span>SERVICE</span></div>
      </div>
    </section>

    <section className="welcome-verse page-pad" aria-labelledby="welcome-verse-title">
      <div className="welcome-verse-kicker"><BookOpenText size={23}/><span> A WORD FOR OUR COMMUNITY</span></div>
      <div className="welcome-verse-content">
        <h2 id="welcome-verse-title">“Now therefore ye are no more strangers and foreigners, but fellowcitizens with the saints, and of the household of God.”</h2>
        <strong>Ephesians 2:19 (KJV)</strong>
        <p><em>You belong here.</em> In Christ, we find more than a place to worship. We find a family, a community and a place to grow together.</p>
      </div>
      <div className="welcome-verse-index">01</div>
    </section>

    <section className="monthly-word page-pad">
      <div className="monthly-word-mark"><BookOpenText size={25}/><span>PAUSE · REFLECT · GROW</span></div>
      <div className="monthly-word-copy">
        <span className="eyebrow">{monthlyWord.label || 'WORD FOR THE MONTH'} · {monthlyWord.month}</span>
        <h2>{monthlyWord.theme}</h2>
        <blockquote>“{monthlyWord.verse}”</blockquote>
        <strong className="monthly-word-reference">{monthlyWord.reference}</strong>
        <p>{monthlyWord.reflection}</p>
      </div>
      <div className="monthly-word-side"><span>02</span><small>A THOUGHT TO CARRY WITH YOU</small></div>
    </section>


    <section className="welcome-band">
      <div className="welcome-label">COME AS YOU ARE <span>✳</span></div>
      <div><h2>A familiar face.<br/><em>A place to belong.</em></h2><p>Church is more than a Sunday gathering. It is people showing up for one another, sharing hope and making a difference in the places we call home.</p></div>
    </section>


    <section className="service-section page-pad">
      <div className="service-intro"><span className="eyebrow">JOIN US</span><h2>Your next Sunday<br/>starts <em>here.</em></h2><p>We would love to welcome you. Find the practical details you need before you arrive.</p><Link to="/visit" className="text-link">Plan a visit</Link></div>
      <div className="service-details">
        <div className="detail-row"><CalendarDays/><div><small>WHEN WE GATHER</small><strong>Sunday worship</strong><span>Service schedule to be confirmed by the church</span></div></div>
        <div className="detail-row"><Clock3/><div><small>TIME</small><strong>Time to be confirmed</strong><span>We will update this with verified information</span></div></div>
        <div className="detail-row"><MapPin/><div><small>FIND US</small><strong>ACK Trinity Church</strong><span>Church location to be confirmed</span></div></div>
      </div>
    </section>

    <section className="ministry-section page-pad">
      <div className="section-heading-row"><SectionTitle eyebrow="LIFE TOGETHER" title={<>A church is built<br/>by its <em>people.</em></>} text="Discover some of the ways a church community can learn, care and grow together."/><Link to="/ministries" className="text-link">Explore ministries</Link></div>
      <div className="ministry-grid">{ministries.map((m, i)=><article className="ministry-card" key={m.number}><div className="ministry-photo"><img src={m.image} alt=""/></div><div className="ministry-caption"><span>{m.number} / COMMUNITY</span><h3>{m.title}</h3><p>{m.text}</p></div></article>)}</div>
    </section>

    <section className="sermon-section page-pad">
      <div className="section-heading-row"><SectionTitle eyebrow="LISTEN AGAIN · SHARE THE MESSAGE" title={<>Words to carry<br/><em>through the week.</em></>} text="A proposed online home for past messages, so the encouragement of Sunday can travel with you."/><Link to="/sermons" className="text-link">Visit sermon library</Link></div>
      <div className="sermon-grid">{sermons.slice(0,2).map(s=><SermonCard key={s.id} sermon={s}/>)}</div>
      <div className="library-note"><span><HeartHandshake size={18}/> A new way to stay connected beyond Sunday.</span><Link to="/sermons">Explore the idea</Link></div>
    </section>

    <section className="community-feature">
      <div className="community-image"><img src="/images/kenyan-outreach.jpg" alt="African community volunteers sharing practical support with neighbours"/></div>
      <div className="community-copy"><span className="eyebrow">FAITH IN ACTION</span><h2>Our faith finds its feet <em>in service.</em></h2><p>From caring for neighbours to creating opportunities for the next generation, community is something we build together.</p><Link to="/community" className="button button-light">Explore community work</Link></div>
    </section>

    <section className="events-section page-pad">
      <div className="section-heading-row"><SectionTitle eyebrow="MAKE A DATE" title={<>Life at ACK<br/><em>Trinity.</em></>} text="Gatherings and moments to connect. The examples below are illustrative and can be replaced with the church calendar."/><Link to="/events" className="text-link">All events</Link></div>
      <div className="event-list">{events.slice(0,2).map((e,i)=><article className="event-row" key={e.title}><div className="event-date"><strong>{e.date}</strong><span>{e.month}</span></div><div className="event-main"><span className="eyebrow">CHURCH CALENDAR · SAMPLE</span><h3>{e.title}</h3><p>{e.description}</p></div><div className="event-meta"><span><Clock3 size={15}/>{e.time}</span><span><MapPin size={15}/>{e.place}</span></div></article>)}</div>
    </section>
    <section className="closing-cta"><span className="eyebrow">YOUR PLACE IN THE STORY</span><h2>We would be glad<br/>to <em>meet you.</em></h2><Link to="/visit" className="button button-dark">Come and say hello</Link></section>
  </>
}
