import { useState, useEffect } from "react";
import api from "../services/api";
import AnswerForm from "../components/AnswerForm";

export default function AdminDashboard() {
  const [questions, setQuestions] = useState([]);
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const response = await api.get("/questions");
        setQuestions(response.data);
      } catch (error) {
        console.error("Error fetching questions:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchQuestions();
  }, []);

  const handleDelete = async (questionId) => {
    if (window.confirm("Are you sure you want to delete this question?")) {
      try {
        await api.delete(`/questions/${questionId}`);
        setQuestions(questions.filter(q => q.id !== questionId));
      } catch (error) {
        console.error("Error deleting question:", error);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Admin Dashboard</h1>
          
          {loading ? (
            <div className="flex justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
            </div>
          ) : (
            <div className="bg-white shadow overflow-hidden sm:rounded-lg">
              <ul className="divide-y divide-gray-200">
                {questions.map(question => (
                  <li key={question.id} className="px-6 py-4 hover:bg-gray-50">
                    <div className="flex items-center justify-between">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-indigo-600 truncate">
                          {question.title}
                        </p>
                        <p className="text-sm text-gray-500 truncate">
                          {question.description}
                        </p>
                        <div className="mt-1 flex flex-wrap gap-2">
                          <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${question.isPublic ? 'bg-green-100 text-green-800' : 'bg-purple-100 text-purple-800'}`}>
                            {question.isPublic ? 'Public' : 'Private'}
                          </span>
                          <span className="text-xs text-gray-500">
                            Asked by: {question.userId}
                          </span>
                        </div>
                      </div>
                      <div className="ml-4 flex-shrink-0 flex space-x-2">
                        <button
                          onClick={() => setSelectedQuestion(question)}
                          className="px-3 py-1 bg-amber-500 text-white text-xs rounded hover:bg-amber-600"
                        >
                          {question.answers.length > 0 ? 'Edit Answer' : 'Add Answer'}
                        </button>
                        <button
                          onClick={() => handleDelete(question.id)}
                          className="px-3 py-1 bg-red-500 text-white text-xs rounded hover:bg-red-600"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                    
                    {selectedQuestion?.id === question.id && (
                      <div className="mt-4 pl-4 border-l-4 border-indigo-200">
                        <AnswerForm 
                          questionId={question.id} 
                          initialAnswer={question.answers[0]?.answerText || ""}
                          onSuccess={() => {
                            setSelectedQuestion(null);
                            // Refresh questions or update state
                          }}
                        />
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}