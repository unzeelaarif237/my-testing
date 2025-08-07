export default function QuestionCard({ question }) {
  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="p-6">
        <h3 className="text-xl font-semibold text-indigo-600 mb-2">{question.title}</h3>
        <p className="text-gray-600 mb-4">{question.description}</p>
        
        {question.answers.length > 0 ? (
          <div className="bg-gray-50 p-4 rounded-md mb-4">
            <h4 className="font-medium text-emerald-600 mb-2">Admin Answer:</h4>
            <p className="text-gray-700">{question.answers[0].answerText}</p>
          </div>
        ) : (
          <div className="bg-amber-50 p-3 rounded-md text-amber-800 text-sm">
            Not answered yet
          </div>
        )}
        
        <div className="flex justify-between items-center text-sm text-gray-500">
          <span>{question.isPublic ? "Public" : "Private"}</span>
          <span>Posted 2 days ago</span>
        </div>
      </div>
    </div>
  );
}