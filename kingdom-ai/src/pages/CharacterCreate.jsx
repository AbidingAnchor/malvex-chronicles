import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const characterClasses = [
  {
    name: 'Knight',
    icon: '⚔️',
    description: 'A sworn defender clad in iron, built for honor and endurance.',
  },
  {
    name: 'Rogue',
    icon: '🗡️',
    description: 'A shadow-wise wanderer who survives by speed, wit, and nerve.',
  },
  {
    name: 'Mage',
    icon: '🔮',
    description: 'A seeker of old powers who bends mystery into fire and fate.',
  },
]

function CharacterCreate() {
  const [characterName, setCharacterName] = useState('')
  const [selectedClass, setSelectedClass] = useState(characterClasses[0].name)
  const navigate = useNavigate()

  function handleSubmit(event) {
    event.preventDefault()

    localStorage.setItem(
      'malvex-character',
      JSON.stringify({
        name: characterName.trim(),
        className: selectedClass,
      }),
    )

    navigate('/game')
  }

  return (
    <main className="create-page">
      <form className="create-form" onSubmit={handleSubmit}>
        <div className="create-heading">
          <p className="eyebrow">Choose your champion</p>
          <h1>Malvex</h1>
          <p className="landing-subtitle">Chronicles of the Dark Crownlands</p>
        </div>

        <label className="name-field" htmlFor="character-name">
          Character Name
          <input
            id="character-name"
            name="character-name"
            type="text"
            value={characterName}
            onChange={(event) => setCharacterName(event.target.value)}
            placeholder="Name your hero"
            required
          />
        </label>

        <fieldset className="class-field">
          <legend>Class</legend>
          <div className="class-grid">
            {characterClasses.map((characterClass) => (
              <label
                className={`class-card ${
                  selectedClass === characterClass.name ? 'is-selected' : ''
                }`}
                key={characterClass.name}
              >
                <input
                  type="radio"
                  name="character-class"
                  value={characterClass.name}
                  checked={selectedClass === characterClass.name}
                  onChange={() => setSelectedClass(characterClass.name)}
                />
                <span className="class-icon" aria-hidden="true">
                  {characterClass.icon}
                </span>
                <span className="class-name">{characterClass.name}</span>
                <span className="class-description">{characterClass.description}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <button className="primary-button" type="submit">
          Begin Your Journey
        </button>
      </form>
    </main>
  )
}

export default CharacterCreate
