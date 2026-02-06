import { Play, Plus, ThumbsUp } from 'lucide-react'

export default function ButtonPanel ({
  gameOver,
  gamePhase,
  startGame,
  hit,
  stand
}) {
  return (
    <div className='btn-game-row'>
      <button className='btn-game btn-game-deal' onClick={startGame}>
        <Play size={20} />
        {gamePhase === 'playing' ? 'Redeal' : 'New Hand'}
      </button>
      <button
        className='btn-game btn-game-hit'
        onClick={hit}
        disabled={gameOver}
      >
        <Plus size={20} />
        Hit
      </button>
      <button
        className='btn-game btn-game-stand'
        disabled={gameOver}
        onClick={stand}
      >
        <ThumbsUp size={20} />
        Stand
      </button>
    </div>
  )
}
