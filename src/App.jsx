import React, { useState } from 'react'
import { motion } from 'framer-motion'

const characters = [
  {
    name: 'Jon Snow',
    house: 'Stark (raised)',
    quote: 'I am the sword in the darkness. I am the watcher on the walls.',
    description: 'The bastard son of Eddard Stark, raised at Winterfell. Loyal, honorable, and a key figure in the fight against the White Walkers.'
  },
  {
    name: 'Daenerys Targaryen',
    house: 'Targaryen',
    quote: 'I am the blood of the dragon.',
    description: 'The last surviving Targaryen, exiled in Essos. Known as the Mother of Dragons, she seeks to reclaim the Iron Throne.'
  },
  {
    name: 'Tyrion Lannister',
    house: 'Lannister',
    quote: 'I drink and I know things.',
    description: 'The sharp-witted dwarf of House Lannister, underestimated by many, but one of the cleverest minds in Westeros.'
  },
  {
    name: 'Arya Stark',
    house: 'Stark',
    quote: 'A girl has no name.',
    description: 'The youngest daughter of Eddard Stark, trained by the Faceless Men, becoming a deadly assassin.'
  }
]

const regions = [
  { name: 'Winterfell', house: 'Stark', description: 'The ancestral castle of House Stark, located in the North. Known for its honor, loyalty, and harsh winters.' },
  { name: "King's Landing", house: 'Baratheon (at the start)', description: 'The capital of the Seven Kingdoms, seat of the Iron Throne, and center of political intrigue.' },
  { name: 'The Wall', house: "Night's Watch", description: 'A massive wall of ice in the North, defending the realms of men from the dangers beyond.' },
  { name: 'Dragonstone', house: 'Targaryen', description: 'An ancient stronghold of House Targaryen, built with dragonstone and overlooking the Narrow Sea.' }
]

function Card({ item, idx }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: idx * 0.08 }}
      className="card"
    >
      <h3 className="card-title">{item.name}</h3>
      {item.house && <p className="card-sub">House: {item.house}</p>}
      {item.quote && <p className="card-quote">“{item.quote}”</p>}
      <p className="card-desc">{item.description}</p>
    </motion.div>
  )
}

export default function App() {
  const [view, setView] = useState('characters')
  const content = view === 'characters' ? characters : regions

  return (
    <div className="app">
      <header className="hero">
        <h1>Game of Thrones Archive</h1>
        <div className="controls">
          <button className={view === 'characters' ? 'btn active' : 'btn'} onClick={() => setView('characters')}>Characters</button>
          <button className={view === 'regions' ? 'btn active' : 'btn'} onClick={() => setView('regions')}>Regions</button>
        </div>
      </header>

      <main className="grid">
        {content.map((item, idx) => <Card key={idx} item={item} idx={idx} />)}
      </main>

      <footer className="footer">
        <small>Made with ❤️ — deployable to Vercel or Netlify</small>
      </footer>
    </div>
  )
}
