const Scoreboard = ({ player1, player2, message = '' }) => {
  const PlayerScore = ({ player }) => {
    const isWinner = message && message.includes(player.name)
    const winnerClass = isWinner ? 'winner-pulse' : ''

    return (
      <div className={`scoreboard-player ${winnerClass}`}>
        {player.name}: {player.score}
      </div>
    )
  }

  return (
    <div className='scoreboard'>
      <PlayerScore player={player1} />
      {message && (
        <div className='scoreboard-message'>
          <span>{message}</span>
        </div>
      )}
      <PlayerScore player={player2} />
    </div>
  )
}

export default Scoreboard
