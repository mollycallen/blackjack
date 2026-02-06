import { useState, useEffect } from 'react'

const SUITS = {
  HEARTS: 'hearts',
  DIAMONDS: 'diamonds',
  CLUBS: 'clubs',
  SPADES: 'spades'
}

const PlayingCard = ({
  faceValue,
  suit,
  initialFaceUp = true,
  width = '90px'
}) => {
  const [faceUp, setFaceUp] = useState(initialFaceUp)

  useEffect(() => {
    setFaceUp(initialFaceUp)
  }, [initialFaceUp])

  const getSuitEntity = suit => {
    switch (suit.toLowerCase()) {
      case SUITS.HEARTS:
        return '♥'
      case SUITS.DIAMONDS:
        return '♦'
      case SUITS.CLUBS:
        return '♣'
      case SUITS.SPADES:
        return '♠'
      default:
        return suit
    }
  }

  const suitEntity = getSuitEntity(suit)
  const isRed =
    suit.toLowerCase() === SUITS.HEARTS || suit.toLowerCase() === SUITS.DIAMONDS

  const height = `${(parseInt(width) * 4) / 3}px`
  const cardDescription = `${faceValue} of ${suit}`
  const colorClass = isRed ? 'card-red' : 'card-black'

  return (
    <div
      className='card-container'
      style={{
        width: width,
        height: height,
        cursor: 'pointer'
      }}
      aria-label={cardDescription}
      role='img'
      aria-roledescription='playing card'
    >
      <div className={`card ${faceUp ? '' : 'flipped'}`}>
        <div className={`card-front card-face ${colorClass}`}>
          <div className='card-corner card-corner-top'>
            {faceValue}
            <br />
            {suitEntity}
          </div>
          <div className='card-center'>{suitEntity}</div>
          <div className='card-corner card-corner-bottom'>
            {suitEntity}
            <br />
            {faceValue}
          </div>
        </div>
        <div className='card-back card-face' aria-label='Card back'>
          <div className='card-back-icon'>🂠</div>
        </div>
      </div>
    </div>
  )
}

export default PlayingCard
