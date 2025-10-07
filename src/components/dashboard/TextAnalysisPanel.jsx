import React from 'react';
import { Grid, Typography, TextField, Button } from '@mui/material';
import { setText, setLoading, setSentiment } from '../../store';
import { useDispatch, useSelector } from 'react-redux';
import getSentiment from '../../api';

const TextAnalysisPanel = () => {
  const text = useSelector((state) => state.text);
  const loading = useSelector((state) => state.loading);
  const dispatch = useDispatch();

  const handleChange = (e) => {
    const value = e.target.value;
    dispatch(setText(value));
  };

  const handleSubmit = async () => {
    if (!text.trim()) return;

    dispatch(setLoading(true));

    setTimeout(async () => {
      const result = await getSentiment(text);
      const sentimentData = {
        label: result,
        probability: {
          pos: Math.random().toFixed(2),
          neg: Math.random().toFixed(2),
          neutral: Math.random().toFixed(2),
        },
      };
      dispatch(setSentiment(sentimentData));
    }, 800);
  };

  return (
    <Grid item xs={12} md={6} sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        Text Analysis
      </Typography>
      <TextField
        fullWidth
        multiline
        rows={6}
        label="Enter text for sentiment analysis"
        value={text}
        aria-label="Text Input for sentiment analysis"
        onChange={handleChange}
        variant="outlined"
        sx={{ mb: 2 }}
      />
      <Button
        variant="contained"
        color="primary"
        onClick={handleSubmit}
        fullWidth
        disabled={loading || !text.trim()}
        tabIndex={0}
      >
        Analyze
      </Button>
    </Grid>
  );
};

export default TextAnalysisPanel;
