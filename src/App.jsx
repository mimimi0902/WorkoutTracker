
import { useState } from 'react'

function App() {
  const [exercise, setExercise] = useState('')
  const [weight, setWeight] = useState('')
  const [reps, setReps] = useState('')
  const [sets, setSets] = useState('')

  return (
    <main>
      <h1>筋トレ記録アプリ</h1>

      <h2>トレーニング種目</h2>

      <select
        value={exercise}
        onChange={(e) => setExercise(e.target.value)}
      >
        <option value="">種目を選択してください</option>
        <option value="ベンチプレス">ベンチプレス</option>
        <option value="スクワット">スクワット</option>
        <option value="デッドリフト">デッドリフト</option>
        <option value="ダンベルプレス">ダンベルプレス</option>
        <option value="ラットプルダウン">ラットプルダウン</option>
        <option value="ショルダープレス">ショルダープレス</option>
      </select>

      <h2>トレーニング内容</h2>

      <p>重量（kg）</p>
      <input
        type="number"
        min="0"
        step="0.5"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      />

      <p>回数（rep）</p>
      <input
        type="number"
        min="1"
        step="1"
        value={reps}
        onChange={(e) => setReps(e.target.value)}
      />

      <p>セット数</p>
      <input
        type="number"
        min="1"
        step="1"
        value={sets}
        onChange={(e) => setSets(e.target.value)}
      />

      <h2>入力内容の確認</h2>
      <p>選択した種目：{exercise}</p>
      <p>重量：{weight} kg</p>
      <p>回数：{reps} 回</p>
      <p>セット数：{sets} セット</p>
    </main>
  )
}

export default App
