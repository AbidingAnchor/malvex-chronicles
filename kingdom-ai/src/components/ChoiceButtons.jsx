function ChoiceButtons({ choices, disabled, onChoiceSelect }) {
  if (disabled) {
    return (
      <section className="choice-panel choice-panel-loading" aria-label="Player choices">
        <div className="narrator-loading" role="status" aria-live="polite">
          <span className="loading-spinner" aria-hidden="true"></span>
          <span>The narrator stirs...</span>
        </div>
      </section>
    )
  }

  return (
    <section className="choice-panel" aria-label="Player choices">
      {choices.map((choice) => (
        <button
          className="choice-button"
          disabled={disabled}
          type="button"
          key={choice}
          onClick={() => onChoiceSelect(choice)}
        >
          {choice}
        </button>
      ))}
    </section>
  )
}

export default ChoiceButtons
