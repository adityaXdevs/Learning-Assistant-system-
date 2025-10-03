import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button, Form, FormGroup, Label, Input, Card, CardBody, CardTitle } from "reactstrap";

const shuffleArray = (array) => {
    let shuffledArray = [...array];
    for (let i = shuffledArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledArray[i], shuffledArray[j]] = [shuffledArray[j], shuffledArray[i]];
    }
    return shuffledArray;
};

const AssessmentPage = () => {
    const { id } = useParams();
    const navigate = useNavigate(); // useNavigate hook for navigation
    const [assessments, setAssessments] = useState([]);
    const [selectedAnswers, setSelectedAnswers] = useState({});
    const [score, setScore] = useState(0);
    const [totalQuestions, setTotalQuestions] = useState(0);
    const [resultSummary, setResultSummary] = useState('');
    const [incorrectAnswers, setIncorrectAnswers] = useState({});
    const [isSubmitted, setIsSubmitted] = useState(false);

    // useEffect(() => {
    //     console.log("Fetching assessment with ID:", id); // Debug
    //     fetch(`http://localhost/backend/api/fetch_assessment.php?id=${id}`)
    //         .then((response) => response.json())
    //         .then((data) => {
    //             if (data && Array.isArray(data) && data.length > 0) {
    //                 setAssessments(shuffleArray(data));
    //                 setTotalQuestions(data.length);
    //             } else {
    //                 console.error("Assessment not found");
    //             }
    //         })
    //         .catch((error) => console.error("Error fetching assessment data:", error));
    // }, [id]);

    useEffect(() => {
        console.log("Fetching assessment with ID:", id);
        fetch(`http://localhost/backend/api/fetch_assessment.php?id=${id}`)
            .then((response) => response.json())
            .then((data) => {
                console.log("Backend response:", data); // Log the response
                if (data && !data.error) {
                    // Convert object to array for uniform processing
                    const assessmentsArray = Array.isArray(data) ? data : [data];
                    setAssessments(shuffleArray(assessmentsArray));
                    setTotalQuestions(assessmentsArray.length);
                } else {
                    console.error("Assessment not found:", data.error);
                }
            })
            .catch((error) => console.error("Error fetching assessment data:", error));
    }, [id]);

    const handleAnswerChange = (assessmentId, selectedOption) => {
        setSelectedAnswers((prevAnswers) => ({
            ...prevAnswers,
            [assessmentId]: selectedOption,
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        const payload = {
            assessmentId: id,
            selectedAnswers: selectedAnswers,
        };

        fetch('http://localhost/backend/api/update_assessment_result.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
        })
            .then((response) => response.text())
            .then((data) => {
                try {
                    const jsonData = JSON.parse(data);
                    if (jsonData.status === "success") {
                        setScore(jsonData.score);
                        setResultSummary(jsonData.resultSummary);
                        setIncorrectAnswers(jsonData.incorrectAnswers);
                        setIsSubmitted(true);
                        // Redirect to result page after submission
                        navigate('/result', {
                            state: {
                                score: jsonData.score,
                                resultSummary: jsonData.resultSummary,
                                incorrectAnswers: jsonData.incorrectAnswers,
                                totalQuestions,
                            },
                        });
                    } else {
                        alert('Error: ' + jsonData.message);
                    }
                } catch (error) {
                    console.error('Error parsing JSON:', error);
                }
            });
    };

    const progress = (Object.keys(selectedAnswers).length / totalQuestions) * 100;

    if (assessments.length === 0) {
        return <div className="container mt-5">Loading...</div>;
    }

    return (
        <div className="container mt-5">
            <h3 className="text-center">Assessment {id}</h3>
            <Form onSubmit={handleSubmit}>
                {assessments.map((assessment, questionIndex) => {
                    const assessmentId = assessment._id.$oid || assessment._id.toString();

                    return (
                        <Card className="mb-4 shadow-sm" key={assessmentId}>
                            <CardBody>
                                <CardTitle tag="h5" className="mb-3">
                                    Question {questionIndex + 1}: {assessment.question}
                                </CardTitle>

                                {assessment.mcq_options.map((option, optionIndex) => {
                                    const optionKey = `${assessmentId}-${optionIndex}`;
                                    return (
                                        <FormGroup key={optionKey} className="mb-2">
                                            <Input
                                                type="radio"
                                                id={`option-${assessmentId}-${optionIndex}`}
                                                name={`question-${assessmentId}`}
                                                value={option}
                                                onChange={() => handleAnswerChange(assessmentId, option)}
                                                checked={selectedAnswers[assessmentId] === option}
                                                disabled={isSubmitted}
                                            />
                                            <Label for={`option-${assessmentId}-${optionIndex}`} className="ms-2">
                                                {option}
                                            </Label>
                                        </FormGroup>
                                    );
                                })}
                            </CardBody>
                        </Card>
                    );
                })}

                {!isSubmitted && (
                    <div className="d-flex justify-content-center">
                        <Button color="primary" size="lg" type="submit" className="px-5">
                            Submit
                        </Button>
                    </div>
                )}
            </Form>
        </div>
    );
};

export default AssessmentPage;
