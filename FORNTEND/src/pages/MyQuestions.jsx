import { useState, useEffect } from "react";
import QuestionCard from "../components/QuestionCard";
import api from "../services/api";

export default function MyQuestions() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const response = await api.get("/questions/my");
        setQuestions(response.data);
      } catch (error) {
        console.error("Error fetching questions:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchQuestions();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">My Questions</h1>
          
          {loading ? (
            <div className="flex justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
            </div>
          ) : questions.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">You haven't asked any questions yet.</p>
              <a href="/ask" className="mt-4 inline-block px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">
                Ask Your First Question
              </a>
            </div>
          ) : (
            <div className="space-y-6">
              {questions.map(question => (
                <div key={question.id} className="bg-white shadow rounded-lg overflow-hidden">
                  <QuestionCard question={question} />
                  <div className="bg-gray-50 px-6 py-3 flex justify-end space-x-3">
                    <button className="text-sm text-indigo-600 hover:text-indigo-800">Edit</button>
                    <button className="text-sm text-red-600 hover:text-red-800">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}