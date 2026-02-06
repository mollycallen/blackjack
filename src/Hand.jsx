import React, { useEffect, useState } from 'react'
import PlayingCard from './PlayingCard'

const Hand = ({
  dealtCards,
  dealer = false,
  gameStart = false,
  gameOver = false
}) => {
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    if (gameStart) {
      const timer = setTimeout(() => setAnimate(true), 50)
      return () => clearTimeout(timer)
    } else {
      setAnimate(false)
    }
  }, [gameStart])

  return (
    <div
      className='hand'
      style={{ height: '120px', display: 'flex', margin: '8px 0' }}
    >
      {(!dealtCards || dealtCards.length === 0) && (
        <span className='no-cards-message'>No cards to show.</span>
      )}
      <div className='hand-cards'>
        {dealtCards.map((card, index) => (
          <div
            key={index}
            className={`card-transition ${animate ? 'animate' : ''}`}
            style={{
              width: '70px',
              height: '120px',
              position: 'absolute',
              left: `${index * 40}px`,
              zIndex: index
            }}
          >
            <PlayingCard
              faceValue={card.value}
              suit={card.suit}
              initialFaceUp={gameOver || !(dealer && index === 0)}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default Hand
