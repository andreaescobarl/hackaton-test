import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [filesChanged, setFilesChanged] = useState<number>(0);
  const [linesAdded, setLinesAdded] = useState<number>(0);
  const [hoursSinceLastDeploy, setHoursSinceLastDeploy] = useState<number>(0);
  const [isFridayAfter3pm, setIsFridayAfter3pm] = useState<boolean>(false);
  const [riskScore, setRiskScore] = useState<number>(0);

  useEffect(() => {
    calculateRiskScore();
  }, [filesChanged, linesAdded, hoursSinceLastDeploy, isFridayAfter3pm]);

  const calculateRiskScore = () => {
    // Base risk calculation
    let score = 0;

    // Files changed (0-30 points)
    score += Math.min(filesChanged * 2, 30);

    // Lines added (0-40 points)
    score += Math.min(linesAdded / 10, 40);

    // Time since last deploy (inverse - more time = more risk) (0-20 points)
    if (hoursSinceLastDeploy > 168) {
      // More than a week
      score += 20;
    } else if (hoursSinceLastDeploy > 72) {
      // More than 3 days
      score += 15;
    } else if (hoursSinceLastDeploy > 24) {
      // More than a day
      score += 10;
    } else if (hoursSinceLastDeploy > 0) {
      score += 5;
    }

    // Friday after 3pm special logic
    if (isFridayAfter3pm) {
      score = Math.max(score, 95); // Minimum 95 on Friday after 3pm
      score = Math.min(score + 30, 100); // Add extra penalty
    }

    setRiskScore(Math.min(Math.round(score), 100));
  };

  const getRiskColor = () => {
    if (riskScore < 30) return 'from-green-400 to-green-600';
    if (riskScore < 60) return 'from-yellow-400 to-orange-500';
    if (riskScore < 80) return 'from-orange-500 to-red-500';
    return 'from-red-500 to-red-700';
  };

  const getRiskLabel = () => {
    if (isFridayAfter3pm && riskScore >= 95) {
      return "It's Friday... but hey, YOLO! 🚀";
    }
    if (riskScore < 30) return 'Safe to deploy! ✅';
    if (riskScore < 60) return 'Proceed with caution ⚠️';
    if (riskScore < 80) return 'High risk! 🔥';
    return 'ABORT! ABORT! 🚨';
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-2xl w-full transform hover:scale-105 transition-transform duration-300">
        <h1 className="text-4xl font-bold text-center mb-2 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent animate-pulse">
          Should I Deploy?
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Let's calculate the risk score of your deployment 🎲
        </p>

        <div className="space-y-6">
          {/* Files Changed Input */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">
              Files Changed
            </label>
            <input
              type="number"
              min="0"
              value={filesChanged}
              onChange={(e) => setFilesChanged(Number(e.target.value))}
              className="w-full px-4 py-3 border-2 border-purple-200 rounded-lg focus:outline-none focus:border-purple-500 transition-colors"
              placeholder="0"
            />
          </div>

          {/* Lines Added Input */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">
              Lines Added
            </label>
            <input
              type="number"
              min="0"
              value={linesAdded}
              onChange={(e) => setLinesAdded(Number(e.target.value))}
              className="w-full px-4 py-3 border-2 border-purple-200 rounded-lg focus:outline-none focus:border-purple-500 transition-colors"
              placeholder="0"
            />
          </div>

          {/* Hours Since Last Deploy Input */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">
              Hours Since Last Deploy
            </label>
            <input
              type="number"
              min="0"
              value={hoursSinceLastDeploy}
              onChange={(e) => setHoursSinceLastDeploy(Number(e.target.value))}
              className="w-full px-4 py-3 border-2 border-purple-200 rounded-lg focus:outline-none focus:border-purple-500 transition-colors"
              placeholder="0"
            />
          </div>

          {/* Friday Checkbox */}
          <div className="flex items-center space-x-3 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
            <input
              type="checkbox"
              id="friday"
              checked={isFridayAfter3pm}
              onChange={(e) => setIsFridayAfter3pm(e.target.checked)}
              className="w-5 h-5 text-purple-600 rounded focus:ring-2 focus:ring-purple-500"
            />
            <label htmlFor="friday" className="text-sm font-semibold text-gray-700 cursor-pointer">
              Is it Friday after 3pm? 🤔
            </label>
          </div>

          {/* Risk Score Display */}
          <div className="mt-8 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm font-semibold text-gray-700">Risk Score</span>
              <span className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                {riskScore}
              </span>
            </div>

            {/* Progress Bar */}
            <div className="relative h-8 bg-gray-200 rounded-full overflow-hidden shadow-inner">
              <div
                className={`h-full bg-gradient-to-r ${getRiskColor()} transition-all duration-700 ease-out flex items-center justify-end pr-3`}
                style={{ width: `${riskScore}%` }}
              >
                {riskScore > 10 && (
                  <span className="text-white text-xs font-bold drop-shadow">
                    {riskScore}%
                  </span>
                )}
              </div>
            </div>

            {/* Risk Label */}
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-800 animate-bounce">
                {getRiskLabel()}
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 pt-6 border-t border-gray-200 text-center">
          <p className="text-sm text-gray-500">
            Remember: With great power comes great responsibility 💪
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
