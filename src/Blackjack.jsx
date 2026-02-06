import React, { useState, useCallback, useMemo } from 'react'
import Hand from './Hand'
import useCardDeck from './useCardDeck'
import { calculateScore } from './utils'
import Scoreboard from './Scoreboard'
import ButtonPanel from './ButtonPanel'
import BettingPanel from './BettingPanel'
import BalanceBar from './BalanceBar'
import './styles/card_game.css'

const INITIAL_DEAL = 2
const MIN_CARDS_FOR_GAME = 10
const STARTING_BALANCE = 500

const Blackjack = () => {
  const { dealCards, resetDeck, remainingCards } = useCardDeck()
  const [dealerCards, setDealerCards] = useState([])
  const [playerCards, setPlayerCards] = useState([])
  const [gameOver, setGameOver] = useState(true)
  const [gameStart, setGameStart] = useState(false)
  const [winner, setWinner] = useState(null)
  const [playerWins, setPlayerWins] = useState(0)
  const [dealerWins, setDealerWins] = useState(0)

  // Betting state
  const [balance, setBalance] = useState(STARTING_BALANCE)
  const [currentBet, setCurrentBet] = useState(0)
  const [gamePhase, setGamePhase] = useState('betting') // betting | playing | ended
  const [resultMessage, setResultMessage] = useState('')

  const playerScore = useMemo(() => calculateScore(playerCards), [playerCards])
  const dealerScore = useMemo(() => calculateScore(dealerCards), [dealerCards])

  const determineWinner = useCallback((playerScore, dealerScore) => {
    if (playerScore > 21) {
      return 'Dealer'
    } else if (dealerScore > 21) {
      return 'Player'
    } else if (playerScore > dealerScore) {
      return 'Player'
    } else if (dealerScore > playerScore) {
      return 'Dealer'
    } else if (dealerScore === playerScore) {
      return 'Tie'
    }
  }, [])

  const isNaturalBlackjack = cards =>
    cards.length === 2 && calculateScore(cards) === 21

  // Betting helpers
  const addChip = val => {
    if (currentBet + val <= balance) setCurrentBet(b => b + val)
  }

  const clearBet = () => setCurrentBet(0)

  // Start new hand → go to betting phase
  const startNewHand = () => {
    if (balance <= 0) {
      setBalance(STARTING_BALANCE)
    }
    setGamePhase('betting')
    setGameOver(true)
    setGameStart(false)
    setWinner(null)
    setResultMessage('')
    setCurrentBet(0)
    setDealerCards([])
    setPlayerCards([])
  }

  // Confirm bet and deal cards
  const confirmBetAndDeal = () => {
    if (currentBet <= 0) return
    setBalance(b => b - currentBet)
    if (remainingCards < MIN_CARDS_FOR_GAME) {
      resetDeck()
    }
    setGameStart(true)
    setGameOver(false)
    setGamePhase('playing')
    setWinner(null)
    setResultMessage('')

    const newPlayerCards = dealCards(INITIAL_DEAL)
    setPlayerCards(newPlayerCards)
    const newDealerCards = dealCards(INITIAL_DEAL)
    setDealerCards(newDealerCards)

    // Check for natural blackjack on deal
    if (calculateScore(newPlayerCards) === 21) {
      setTimeout(() => {
        const ds = calculateScore(newDealerCards)
        setGameOver(true)
        setGamePhase('ended')
        if (ds === 21) {
          setWinner("It's a tie!")
          setBalance(b => b + currentBet)
          setResultMessage('Both blackjack — push')
        } else {
          const payout = Math.floor(currentBet * 1.5)
          setWinner('Player wins!')
          setBalance(b => b + currentBet + payout)
          setResultMessage(`Blackjack! +$${payout}`)
          setPlayerWins(prev => prev + 1)
        }
      }, 800)
    }
  }

  const hit = () => {
    const newCards = dealCards(1)
    const updatedPlayerCards = [...playerCards, ...newCards]
    setPlayerCards(updatedPlayerCards)

    const newPlayerScore = calculateScore(updatedPlayerCards)
    if (newPlayerScore > 21) {
      setTimeout(() => {
        endGame(newPlayerScore, dealerScore)
      }, 500)
    }
  }

  const stand = async () => {
    let currentDealerCards = dealerCards
    let currentDealerScore = calculateScore(currentDealerCards)

    while (currentDealerScore < 17) {
      await new Promise(resolve => setTimeout(resolve, 500))
      const newCards = dealCards(1)
      currentDealerCards = [...currentDealerCards, ...newCards]
      currentDealerScore = calculateScore(currentDealerCards)
      setDealerCards(currentDealerCards)
    }

    endGame(playerScore, currentDealerScore)
  }

  const endGame = (finalPlayerScore, finalDealerScore) => {
    setGameOver(true)
    setGamePhase('ended')
    const result = determineWinner(finalPlayerScore, finalDealerScore)

    if (result === 'Player') {
      const isNatural = isNaturalBlackjack(playerCards)
      const payout = isNatural ? Math.floor(currentBet * 1.5) : currentBet
      setBalance(b => b + currentBet + payout)
      setWinner('Player wins!')
      setResultMessage(isNatural ? `Blackjack! +$${payout}` : `+$${payout}`)
      setPlayerWins(prev => prev + 1)
    } else if (result === 'Dealer') {
      setWinner('Dealer wins!')
      setResultMessage(`-$${currentBet}`)
      setDealerWins(prev => prev + 1)
    } else if (result === 'Tie') {
      setWinner("It's a tie!")
      setBalance(b => b + currentBet)
      setResultMessage('Push — bet returned')
    }
  }

  return (
    <div className='blackjack-container'>
      <h2 className='blackjack-title'>♠ Blackjack ♠</h2>

      <Scoreboard
        player1={{ name: 'Dealer', score: dealerWins }}
        player2={{ name: 'Player', score: playerWins }}
        message={winner}
      />

      <BalanceBar
        balance={balance}
        currentBet={currentBet}
        gamePhase={gamePhase}
        resultMessage={resultMessage}
      />

      {gamePhase === 'betting' && (
        <BettingPanel
          balance={balance}
          currentBet={currentBet}
          onAddChip={addChip}
          onClearBet={clearBet}
          onConfirmBet={confirmBetAndDeal}
        />
      )}

      <div className='card-deck-area'>
        <div className='card-deck-inner'>
          <div>
            <div className='hand-label'>
              Dealer: {dealerScore !== 0 && gameOver ? dealerScore : ''}
            </div>
            <Hand
              dealtCards={dealerCards}
              dealer={true}
              gameOver={gameOver}
              gameStart={gameStart}
            />
          </div>

          <div className='hand-divider'>
            <div className='hand-label'>
              Player: {playerScore !== 0 ? playerScore : ''}
            </div>
            <Hand
              dealtCards={playerCards}
              dealer={false}
              gameOver={gameOver}
              gameStart={gameStart}
            />
          </div>
        </div>
      </div>

      {gamePhase === 'ended' && balance <= 0 && (
        <div className='bankrupt-banner'>
          💸 You're out of chips! Click "New Hand" to reset to $
          {STARTING_BALANCE}.
        </div>
      )}

      {gamePhase !== 'betting' && (
        <ButtonPanel
          gameOver={gameOver}
          gamePhase={gamePhase}
          startGame={startNewHand}
          hit={hit}
          stand={stand}
        />
      )}
    </div>
  )
}

export default Blackjack
