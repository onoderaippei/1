'use client'
import { useState } from 'react'

export default function GuessNumberGame() {
  const [targetNumber, setTargetNumber] = useState(Math.floor(Math.random() * 100) + 1)
  const [guess, setGuess] = useState('')
  const [message, setMessage] = useState('1〜100の数字を当ててね！')
  const [attempts, setAttempts] = useState(0)
  const [gameOver, setGameOver] = useState(false)

  const handleGuess = () => {
    const num = parseInt(guess)
    
    if (isNaN(num) || num < 1 || num > 100) {
      setMessage('1〜100の数字を入力してください')
      return
    }

    const newAttempts = attempts + 1
    setAttempts(newAttempts)

    if (num === targetNumber) {
      setMessage(`🎉 正解！ ${newAttempts}回で当てました！`)
      setGameOver(true)
    } else if (num < targetNumber) {
      setMessage('もっと大きいよ！ ⬆️')
    } else {
      setMessage('もっと小さいよ！ ⬇️')
    }

    setGuess('')
  }

  const resetGame = () => {
    setTargetNumber(Math.floor(Math.random() * 100) + 1)
    setGuess('')
    setMessage('1〜100の数字を当ててね！')
    setAttempts(0)
    setGameOver(false)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600 p-4">
      <div className="bg-white rounded-lg shadow-2xl p-8 max-w-md w-full">
        <h1 className="text-4xl font-bold text-center mb-6 text-gray-800">
          数当てゲーム
        </h1>
        
        <div className="text-center mb-6">
          <p className="text-xl mb-2 text-gray-700">{message}</p>
          <p className="text-gray-600">試行回数: {attempts}回</p>
        </div>

        {!gameOver ? (
          <div className="flex flex-col gap-4">
            <input
              type="number"
              value={guess}
              onChange={(e) => setGuess(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleGuess()}
              placeholder="数字を入力"
              className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-gray-800"
              min="1"
              max="100"
            />
            <button
              onClick={handleGuess}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-lg transition duration-200"
            >
              予想する
            </button>
          </div>
        ) : (
          <button
            onClick={resetGame}
            className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-lg transition duration-200"
          >
            もう一度プレイ
          </button>
        )}
      </div>
    </div>
  )
}