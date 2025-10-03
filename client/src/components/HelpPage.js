import React, { useState } from 'react';
import { openai } from "../openai_client";
import { Typography, Button, TextField, Container, Grid, CircularProgress } from "@mui/material";

// Function to fetch help response from OpenAI
async function getHelpResponse(prompt) {
    try {
        const completion = await openai.chat.completions.create({
            messages: [{ role: 'system', content: prompt }],
            model: 'gpt-3.5-turbo'
        });
        return completion.choices[0]['message']['content'];
    } catch (error) {
        console.error("Error fetching help response:", error);
        return "Sorry, something went wrong. Please try again later.";
    }
}

function HelpPage() {
    const [question, setQuestion] = useState("");
    const [response, setResponse] = useState("");
    const [loading, setLoading] = useState(false);

    // Handler for asking a question
    const handleAsk = async () => {
        if (question.trim() === "") {
            // Do not proceed if the question is empty
            return;
        }

        setLoading(true);
        const answer = await getHelpResponse(question);
        setLoading(false);
        setResponse(answer);
    };

    return (
        <Container maxWidth="md">
            <h1>Need Help?</h1>
            <Grid container spacing={2} alignItems="center">
                <Grid item xs={12}>
                    <TextField
                        id="question"
                        label="Enter your question"
                        variant="outlined"
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        fullWidth
                    />
                </Grid>
                <Grid item xs={12}>
                    <Button variant="contained" color="primary" onClick={handleAsk}>Ask</Button>
                </Grid>
                {loading && (
                    <Grid item xs={12}>
                        <Typography variant="body1">Generating the response...</Typography>
                        <CircularProgress size={24} />
                    </Grid>
                )}
                {response && !loading && (
                    <Grid item xs={12}>
                        <Typography variant="body1" style={{ whiteSpace: 'pre-wrap' }}>{response}</Typography>
                    </Grid>
                )}
            </Grid>
        </Container>
    );
}

export default HelpPage;
