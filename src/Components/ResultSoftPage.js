import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Button, Alert } from 'reactstrap';

const ResultSoftPage = () => {
    const location = useLocation();

    // Retrieve result data passed through navigate state
    const { score, totalQuestions, incorrectAnswers = {}, resultSummary } = location.state || {};

    return (
        <div className="container mt-5">
            <h3 className="text-center">Assessment Result</h3>

            <Alert color="info" className="mt-4">
                <h4>Result Summary</h4>
                {/* Display result summary text */}
                <p>{resultSummary}</p>

                {/* Display Percentage Score */}
                <p><strong>Percentage Score:</strong> {Math.round((score / totalQuestions) * 100)}%</p>

                {/* Show Incorrect Answers */}
                {Object.keys(incorrectAnswers).length > 0 ? (
                    <div>
                        <h5>Incorrect Answers:</h5>
                        {Object.keys(incorrectAnswers).map((questionId) => {
                            const { question, yourAnswer, correctAnswer } = incorrectAnswers[questionId] || {};
                            return (
                                <div key={questionId} className="mb-3">
                                    <p><strong>Question:</strong> {question || "Unknown Question"}</p>
                                    <p><strong>Your Answer:</strong> {yourAnswer}</p>
                                    <p><strong>Correct Answer:</strong> {correctAnswer}</p>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <div>No incorrect answers</div>
                )}
            </Alert>

            {/* Back to Course Button */}
            <div className="d-flex justify-content-center">
                <Link to="/course-page">
                    <Button color="secondary" size="lg">Back to Course</Button>
                </Link>
            </div>
        </div>
    );
};

export default ResultSoftPage;
