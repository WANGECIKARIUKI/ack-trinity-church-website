import { Routes, Route } from 'react-router-dom'
import { Layout } from './components/Layout'
import Home from './pages/Home'
import { About, Ministries, OurPeople, Sermons, SermonDetail, Events, Community, Visit, Contact, Admin } from './pages/Pages'

export default function App() {
  return <Routes>
    <Route path="/admin" element={<Admin/>}/>
    <Route element={<Layout/>}>
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/ministries" element={<Ministries/>}/>
      <Route path="/people" element={<OurPeople/>}/>
      <Route path="/sermons" element={<Sermons/>}/>
      <Route path="/sermons/:id" element={<SermonDetail/>}/>
      <Route path="/events" element={<Events/>}/>
      <Route path="/community" element={<Community/>}/>
      <Route path="/visit" element={<Visit/>}/>
      <Route path="/contact" element={<Contact/>}/>
      <Route path="*" element={<div className="not-found"><span className="eyebrow">404 · PAGE NOT FOUND</span><h1>This page took<br/><em>a different path.</em></h1><a className="button button-dark" href="/">Return home</a></div>}/>
    </Route>
  </Routes>
}
