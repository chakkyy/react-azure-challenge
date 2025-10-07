import React from 'react';
import {
  Box,
  Typography,
  CircularProgress,
  Chip,
  Grid,
} from '@mui/material';
import { useSelector } from 'react-redux';

const AnalysisResultPanel = () => {
  const sentiment = useSelector((state) => state.sentiment);
  const loading = useSelector((state) => state.loading);

  const getSentimentColor = (label) => {
    if (label === 'pos') return 'success';
    if (label === 'neg') return 'error';
    return 'default';
  };

  return (
    <Grid item xs={12} md={6} sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        Result
      </Typography>
      {loading ? (
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          minHeight={200}
        >
          <CircularProgress />
        </Box>
      ) : sentiment ? (
        <Box sx={{ mb: 2 }}>
          <Typography
            variant="body2"
            color="text.secondary"
            gutterBottom
          >
            Sentiment:
          </Typography>
          <Chip
            label={sentiment.label.toUpperCase()}
            color={getSentimentColor(sentiment.label)}
            size="large"
          />
        </Box>
      ) : (
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ mt: 2 }}
        >
          Enter text and click "Analyze" to see results
        </Typography>
      )}
    </Grid>
  );
};

export default AnalysisResultPanel;
