const STORAGE_KEY = 'ack-trinity-people-v1'

export const peopleGroups = [
  'Church Leadership',
  'English Choir',
  'Kikuyu Choir',
  'Ushers',
  'Sunday School',
  'Lay Readers',
  'Church Committee'
]

export const samplePeople = [
  { id: 1, name: 'Sample Clergy Name', role: 'Vicar / Parish Priest', group: 'Church Leadership', bio: 'Providing spiritual leadership, pastoral care and guidance to the congregation.', image: '/images/kenyan-worship.jpg', published: true },
  { id: 2, name: 'Sample Leader Name', role: 'Church Chairperson', group: 'Church Leadership', bio: 'Supporting the organisation and shared direction of the church community.', image: '/images/kenyan-community.jpg', published: true },
  { id: 3, name: 'Sample Lay Reader', role: 'Lay Reader', group: 'Lay Readers', bio: 'Serving in worship through scripture reading and liturgical participation.', image: '/images/kenyan-worship.jpg', published: true },
  { id: 4, name: 'Sample Choir Leader', role: 'Choir Chairperson', group: 'English Choir', bio: 'Coordinating rehearsals, choir activities and music ministry.', image: '/images/kenyan-worship.jpg', published: true },
  { id: 5, name: 'Sample Choir Leader', role: 'Choir Chairperson', group: 'Kikuyu Choir', bio: 'Helping lead the choir in worship, fellowship and music ministry.', image: '/images/kenyan-community.jpg', published: true },
  { id: 6, name: 'Sample Usher', role: 'Ushering Team Coordinator', group: 'Ushers', bio: 'Helping visitors and members feel welcomed and supported during services.', image: '/images/kenyan-community.jpg', published: true },
  { id: 7, name: 'Sample Teacher', role: 'Sunday School Teacher', group: 'Sunday School', bio: 'Supporting children as they learn and grow in faith.', image: '/images/kenyan-bible-study.jpg', published: true },
  { id: 8, name: 'Sample Committee Member', role: 'Treasurer', group: 'Church Committee', bio: 'Supporting responsible financial administration and reporting.', image: '/images/kenyan-outreach.jpg', published: true }
]

export function getPeople() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : samplePeople
  } catch {
    return samplePeople
  }
}

export function savePeople(people) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(people))
}
