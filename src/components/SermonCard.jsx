import { Headphones, Play } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function SermonCard({ sermon, featured = false }) {
  return <article className={`sermon-card ${featured ? 'featured' : ''}`}>
    <Link to={`/sermons/${sermon.id}`} className="sermon-image">
      <img src={sermon.image} alt="" />
      <span className="play-button">{sermon.type === 'audio' ? <Headphones size={19}/> : <Play size={19} fill="currentColor"/>}</span>
      <span className="media-label">{sermon.type === 'audio' ? 'AUDIO MESSAGE' : 'VIDEO MESSAGE'}</span>
    </Link>
    <div className="sermon-info"><div className="meta-line">{new Date(sermon.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })} <span>·</span> {sermon.duration}</div>
      <h3><Link to={`/sermons/${sermon.id}`}>{sermon.title}</Link></h3>
      <p>{sermon.description}</p><div className="sermon-foot"><span>{sermon.preacher}</span><Link to={`/sermons/${sermon.id}`} aria-label={`View ${sermon.title}`}>View message</Link></div>
    </div>
  </article>
}
