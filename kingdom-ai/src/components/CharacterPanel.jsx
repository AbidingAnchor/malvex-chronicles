import { useNavigate } from 'react-router-dom'
import Knight from './portraits/Knight'
import Mage from './portraits/Mage'
import Rogue from './portraits/Rogue'

const STORAGE_KEY = 'malvex-character'
const portraits = {
  Knight,
  Mage,
  Rogue,
}

function getItemIcon(item) {
  const normalizedItem = item.toLowerCase()

  if (normalizedItem.includes('sword') || normalizedItem.includes('blade')) {
    return '⚔️'
  }

  if (normalizedItem.includes('potion') || normalizedItem.includes('elixir')) {
    return '🧪'
  }

  if (normalizedItem.includes('shield') || normalizedItem.includes('armor')) {
    return '🛡️'
  }

  if (normalizedItem.includes('ring') || normalizedItem.includes('gem')) {
    return '💍'
  }

  if (normalizedItem.includes('scroll') || normalizedItem.includes('book')) {
    return '📜'
  }

  return '✨'
}

function CharacterPanel({ character }) {
  const navigate = useNavigate()
  const inventory = character.inventory ?? []
  const Portrait = portraits[character.className] ?? Knight

  function handleStartNewGame() {
    localStorage.removeItem(STORAGE_KEY)
    navigate('/create')
  }

  return (
    <aside className="character-panel" aria-labelledby="character-title">
      <p className="eyebrow">Character</p>
      <div className="portrait-frame">
        <Portrait />
      </div>
      <h2 id="character-title">{character.name}</h2>
      <dl>
        <div>
          <dt>Class</dt>
          <dd>{character.className}</dd>
        </div>
        <div>
          <dt>Health</dt>
          <dd>{character.health}</dd>
        </div>
        <div>
          <dt>Gold</dt>
          <dd>{character.gold}</dd>
        </div>
      </dl>

      <section className="inventory-section" aria-labelledby="inventory-title">
        <h3 id="inventory-title">Inventory</h3>
        {inventory.length > 0 ? (
          <ul>
            {inventory.map((item, index) => (
              <li key={`${item}-${index}`}>
                <span aria-hidden="true">{getItemIcon(item)}</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p>No relics carried.</p>
        )}
      </section>

      <button className="secondary-button new-game-button" type="button" onClick={handleStartNewGame}>
        Start New Game
      </button>
    </aside>
  )
}

export default CharacterPanel
