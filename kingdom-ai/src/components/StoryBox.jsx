import { useEffect, useState } from 'react'

function StoryBox({ error, isLoading, story, storyHistory }) {
  const [displayedStory, setDisplayedStory] = useState('')

  useEffect(() => {
    if (!story) {
      queueMicrotask(() => {
        setDisplayedStory('')
      })
      return
    }

    queueMicrotask(() => {
      setDisplayedStory('')
    })

    let currentIndex = 0
    const typewriter = window.setInterval(() => {
      currentIndex += 1
      setDisplayedStory(story.slice(0, currentIndex))

      if (currentIndex >= story.length) {
        window.clearInterval(typewriter)
      }
    }, 24)

    return () => window.clearInterval(typewriter)
  }, [story])

  return (
    <section className="story-box" aria-labelledby="story-title">
      <p className="eyebrow">Current tale</p>
      <h2 id="story-title">The Chronicle Begins</h2>
      {error ? <p className="story-error">{error}</p> : null}
      {!error && isLoading && !story ? <p>The narrator stirs...</p> : null}
      {!error && story ? <p className="typewriter-story">{displayedStory}</p> : null}
      {!error && isLoading && story ? (
        <div className="narrator-loading" role="status" aria-live="polite">
          <span className="loading-spinner" aria-hidden="true"></span>
          <span>The narrator stirs...</span>
        </div>
      ) : null}

      <section className="story-history" aria-labelledby="story-history-title">
        <h3 id="story-history-title">Story History</h3>
        {storyHistory.length > 0 ? (
          <ol>
            {storyHistory.map((historyItem, index) => (
              <li key={`${historyItem}-${index}`}>{historyItem}</li>
            ))}
          </ol>
        ) : (
          <p>No prior chapters yet.</p>
        )}
      </section>
    </section>
  )
}

export default StoryBox
