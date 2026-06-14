import axios from "axios";
import { useEffect, useState } from "react";

function Achievements() {
  const [achievements, setAchievements] = useState([]);

  const getAchievements = async () => {
    try {
      const result = await axios.get(
        "http://localhost:3000/api/achivements/user_achivemnts"
      );

      setAchievements(result.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getAchievements();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-10">
        <h1 className="text-4xl font-bold text-center text-gray-800">
          🏆 Your Achievements
        </h1>

        <p className="text-center text-gray-600 mt-3">
          Milestones that reflect our growth and success.
        </p>
      </div>

      {/* Achievement Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {achievements.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition"
          >
            <div className="text-center">
              <h2 className="text-2xl font-bold text-blue-600">
                {item.achievement_count.toLocaleString()}+
              </h2>

              <h3 className="text-xl font-semibold mt-3 text-gray-800">
                {item.achievement_name}
              </h3>

              <p className="text-gray-600 mt-3">
                {item.description}
              </p>

              <div className="mt-5">
                <span className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm">
                  Year: {item.achievement_year}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {achievements.length === 0 && (
        <div className="text-center mt-20">
          <p className="text-gray-500 text-lg">
            No achievements found.
          </p>
        </div>
      )}
    </div>
  );
}

export default Achievements;