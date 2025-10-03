import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Alert, Button } from 'reactstrap';

const ResultPage = () => {
    const location = useLocation();
    const { score, resultSummary, incorrectAnswers, totalQuestions } = location.state || {};

    return (
        <div className="container mt-5">
            <h3 className="text-center">Assessment Result</h3>
            <Alert color="info" className="mt-4">
                <h4>Result Summary</h4>
                <p>{resultSummary}</p>
                <p><strong>Percentage Score:</strong> {Math.round((score / totalQuestions) * 100)}%</p>

                {Object.keys(incorrectAnswers).length > 0 && (
                    <div>
                        <h5>Incorrect Answers:</h5>
                        {Object.keys(incorrectAnswers).map((questionId) => {
                            const question = incorrectAnswers[questionId]?.question || "Unknown Question";
                            return (
                                <div key={questionId} className="mb-3">
                                    {/* <p><strong>Question:</strong> {question}</p> */}
                                    <p><strong>Your Answer:</strong> {incorrectAnswers[questionId]?.yourAnswer}</p>
                                    <p><strong>Correct Answer:</strong> {incorrectAnswers[questionId]?.correctAnswer}</p>
                                </div>
                            );
                        })}
                    </div>
                )}
            </Alert>

            <div className="d-flex justify-content-center">
                <Link to="/python-programming">
                    <Button color="secondary" size="lg">Back to Assessment</Button>
                </Link>
            </div>
        </div>
    );
};

export default ResultPage;
