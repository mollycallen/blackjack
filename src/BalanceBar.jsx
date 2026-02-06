export default function BalanceBar ({
  balance,
  currentBet,
  gamePhase,
  resultMessage
}) {
  const resultClass = resultMessage.startsWith('+')
    ? 'result-win'
    : resultMessage.startsWith('-')
    ? 'result-loss'
    : 'result-push'

  return (
    <div className='balance-bar'>
      <span>
        💰 Balance: <span className='betting-balance'>${balance}</span>
      </span>
      {gamePhase === 'playing' && (
        <span>
          🎲 Bet: <span className='betting-amount'>${currentBet}</span>
        </span>
      )}
      {gamePhase === 'ended' && resultMessage && (
        <span className={resultClass}>{resultMessage}</span>
      )}
    </div>
  )
}
