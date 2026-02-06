const CHIP_VALUES = [5, 25, 50, 100]

export default function BettingPanel ({
  balance,
  currentBet,
  onAddChip,
  onClearBet,
  onConfirmBet
}) {
  return (
    <div className='betting-panel'>
      <div className='betting-header'>
        <span>
          Balance: <span className='betting-balance'>${balance}</span>
        </span>
        <span>
          Bet: <span className='betting-amount'>${currentBet}</span>
        </span>
      </div>
      <div className='chip-row'>
        {CHIP_VALUES.map(val => (
          <button
            key={val}
            className={`chip chip-${val}`}
            onClick={() => onAddChip(val)}
            disabled={val > balance - currentBet}
          >
            ${val}
          </button>
        ))}
      </div>
      <div className='betting-actions'>
        <button
          className='btn-betting btn-clear'
          onClick={onClearBet}
          disabled={currentBet === 0}
        >
          Clear
        </button>
        <button
          className='btn-betting btn-confirm'
          onClick={onConfirmBet}
          disabled={currentBet === 0}
        >
          Deal
        </button>
      </div>
    </div>
  )
}
