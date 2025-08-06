import React, { useState } from "react";

const emotions = [
  {
    name: "Angry",
    message: "Your boss unfairly blamed you for something you didn’t do!",
    style: "bg-red-200 border-red-500",
    timer: 20,
  },
  {
    name: "Anxious",
    message: "You only have 20 seconds to complete this task! Hurry!",
    style: "bg-yellow-200 border-yellow-500",
    timer: 20,
  },
  {
    name: "Calm",
    message: "Take a deep breath. You're doing great.",
    style: "bg-green-200 border-green-500",
    timer: 20,
  },
];

const generateQuestions = () => {
  return Array.from({ length: 5 }, () => {
    const a = Math.floor(Math.random() * 10) + 1;
    const b = Math.floor(Math.random() * 10) + 1;
    return {
      question: `${a} + ${b} = ?`,
      answer: a + b,
    };
  });
};

export default function EmotionFocusGame() {
  const [phase, setPhase] = useState("intro");
  const [round, setRound] = useState(0);
  const [questions, setQuestions] = useState([]);
  const [userAnswers, setUserAnswers] = useState([]);
  const [startTime, setStartTime] = useState(null);
  const [scores, setScores] = useState([]);

  const startRound = () => {
    setQuestions(generateQuestions());
    setUserAnswers([]);
    setStartTime(Date.now());
    setPhase("quiz");
  };

  const handleAnswer = (value, index) => {
    const updated = [...userAnswers];
    updated[index] = value;
    setUserAnswers(updated);
  };

  const submitRound = () => {
    const endTime = Date.now();
    const correct = questions.reduce((acc, q, i) => acc + (parseInt(userAnswers[i]) === q.answer ? 1 : 0), 0);
    const timeTaken = Math.floor((endTime - startTime) / 1000);
    setScores([...scores, { emotion: emotions[round].name, correct, timeTaken }]);

    if (round + 1 < emotions.length) {
      setRound(round + 1);
      setPhase("trigger");
    } else {
      setPhase("results");
    }
  };

  if (phase === "intro") {
    return (
      <div className="p-6 max-w-xl mx-auto text-center">
        <h1 className="text-2xl font-bold mb-4">🎯 Can You Stay Focused?</h1>
        <p className="mb-4">You will complete a quick task under different emotional states. See how your focus is affected!</p>
        <button onClick={() => setPhase("trigger")} className="px-4 py-2 bg-blue-600 text-white rounded">Start</button>
      </div>
    );
  }

  if (phase === "trigger") {
    const emo = emotions[round];
    return (
      <div className={`p-6 max-w-xl mx-auto text-center border-4 ${emo.style}`}>
        <h2 className="text-xl font-bold mb-2">{emo.name} Mode</h2>
        <p className="mb-4">{emo.message}</p>
        <button onClick={startRound} className="px-4 py-2 bg-black text-white rounded">Start Task</button>
      </div>
    );
  }

  if (phase === "quiz") {
    return (
      <div className="p-6 max-w-xl mx-auto">
        <h2 className="text-xl font-bold mb-4">Answer Quickly!</h2>
        {questions.map((q, i) => (
          <div key={i} className="mb-3">
            <label className="block mb-1">{q.question}</label>
            <input
              type="number"
              value={userAnswers[i] || ""}
              onChange={(e) => handleAnswer(e.target.value, i)}
              className="border px-2 py-1 rounded w-full"
            />
          </div>
        ))}
        <button onClick={submitRound} className="mt-4 px-4 py-2 bg-green-600 text-white rounded">Submit</button>
      </div>
    );
  }

  if (phase === "results") {
    return (
      <div className="p-6 max-w-xl mx-auto text-center">
        <h2 className="text-xl font-bold mb-4">📊 Your Results</h2>
        <table className="w-full mb-6 border">
          <thead>
            <tr>
              <th className="border px-2">Emotion</th>
              <th className="border px-2">Correct</th>
              <th className="border px-2">Time (s)</th>
            </tr>
          </thead>
          <tbody>
            {scores.map((s, i) => (
              <tr key={i}>
                <td className="border px-2 py-1">{s.emotion}</td>
                <td className="border px-2 py-1">{s.correct}/5</td>
                <td className="border px-2 py-1">{s.timeTaken}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mb-4 font-medium">Notice how your emotions may have impacted your focus and speed?</p>
        <button onClick={() => window.location.reload()} className="px-4 py-2 bg-blue-600 text-white rounded">Play Again</button>
      </div>
    );
  }
}