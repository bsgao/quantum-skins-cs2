import React, { useState } from 'react';
import { Brain, ArrowRight, CheckCircle } from 'lucide-react';

const MBTIAssessment = ({ onComplete, onClose }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [result, setResult] = useState(null);

  const questions = [
    {
      id: 'EI',
      question: "In CS2, do you prefer to:",
      options: [
        { text: "Lead the team and make strategic calls", value: 'E', desc: "Extroverted" },
        { text: "Focus on individual performance and analysis", value: 'I', desc: "Introverted" }
      ]
    },
    {
      id: 'SN',
      question: "When approaching a new map, you:",
      options: [
        { text: "Study the layout and memorize angles systematically", value: 'S', desc: "Sensing" },
        { text: "Look for creative strategies and unexpected plays", value: 'N', desc: "Intuitive" }
      ]
    },
    {
      id: 'TF',
      question: "During clutch situations, you:",
      options: [
        { text: "Stay calm and analyze the situation logically", value: 'T', desc: "Thinking" },
        { text: "Trust your instincts and adapt to the moment", value: 'F', desc: "Feeling" }
      ]
    },
    {
      id: 'JP',
      question: "Your preferred playstyle is:",
      options: [
        { text: "Structured and methodical with clear plans", value: 'J', desc: "Judging" },
        { text: "Flexible and adaptive to changing situations", value: 'P', desc: "Perceiving" }
      ]
    },
    {
      id: 'weapon',
      question: "Your go-to weapon type is:",
      options: [
        { text: "Precision rifles (AWP, Scout) for calculated shots", value: 'precision', desc: "Analytical" },
        { text: "Assault rifles (AK-47, M4A4) for versatile combat", value: 'versatile', desc: "Adaptive" },
        { text: "SMGs for aggressive entry fragging", value: 'aggressive', desc: "Bold" },
        { text: "Pistols for clutch situations", value: 'clutch', desc: "Daring" }
      ]
    }
  ];

  const handleAnswer = (questionId, value) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateResult();
    }
  };

  const calculateResult = () => {
    // Simple MBTI calculation based on answers
    let mbti = '';
    
    // E/I
    mbti += answers.EI || 'I';
    
    // S/N
    mbti += answers.SN || 'S';
    
    // T/F
    mbti += answers.TF || 'T';
    
    // J/P
    mbti += answers.JP || 'P';
    
    setResult(mbti);
    setShowResult(true);
  };

  const getProgress = () => {
    return ((currentQuestion + 1) / questions.length) * 100;
  };

  if (showResult && result) {
    return (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-6">
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 max-w-md w-full border border-gray-700">
          <div className="text-center">
            <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-2">Assessment Complete!</h3>
            <div className="text-4xl font-bold text-cyan-400 mb-2">{result}</div>
            <p className="text-gray-300 mb-6">Your CS2 personality type has been determined</p>
            <div className="flex gap-3">
              <button
                onClick={() => onComplete(result)}
                className="flex-1 bg-gradient-to-r from-purple-500 to-cyan-500 px-6 py-3 rounded-xl font-semibold text-white hover:shadow-lg transition-all"
              >
                Apply Results
              </button>
              <button
                onClick={onClose}
                className="px-6 py-3 bg-gray-700 text-gray-300 rounded-xl hover:bg-gray-600 transition-all"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-6">
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 max-w-2xl w-full border border-gray-700">
        <div className="flex items-center gap-3 mb-6">
          <Brain className="w-8 h-8 text-purple-400" />
          <div>
            <h3 className="text-2xl font-bold text-white">CS2 Personality Assessment</h3>
            <p className="text-gray-400">Question {currentQuestion + 1} of {questions.length}</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-700 rounded-full h-2 mb-8">
          <div 
            className="bg-gradient-to-r from-purple-500 to-cyan-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${getProgress()}%` }}
          ></div>
        </div>

        {/* Question */}
        <div className="mb-8">
          <h4 className="text-xl font-semibold text-white mb-6">
            {questions[currentQuestion].question}
          </h4>
          
          <div className="space-y-3">
            {questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(questions[currentQuestion].id, option.value)}
                className={`w-full p-4 rounded-xl border transition-all text-left ${
                  answers[questions[currentQuestion].id] === option.value
                    ? 'border-purple-500 bg-purple-500/20 text-white'
                    : 'border-gray-600 bg-gray-800/50 text-gray-300 hover:border-gray-500'
                }`}
              >
                <div className="font-medium">{option.text}</div>
                <div className="text-sm text-gray-400 mt-1">{option.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <button
            onClick={onClose}
            className="px-6 py-3 bg-gray-700 text-gray-300 rounded-xl hover:bg-gray-600 transition-all"
          >
            Cancel
          </button>
          
          <button
            onClick={nextQuestion}
            disabled={!answers[questions[currentQuestion].id]}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-cyan-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {currentQuestion < questions.length - 1 ? 'Next' : 'Complete'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MBTIAssessment;
