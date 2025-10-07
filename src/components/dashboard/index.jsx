import React from 'react';
import { Typography, Container, Grid } from '@mui/material';
import TextAnalysisPanel from './TextAnalysisPanel';
import AnalysisResultPanel from './AnalysisResultPanel';

const Dashboard = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography
        variant="h3"
        component="h1"
        gutterBottom
        align="center"
        sx={{ mb: 4 }}
      >
        Sentiment Analysis Dashboard
      </Typography>

      <Grid container spacing={3}>
        <TextAnalysisPanel />
        <AnalysisResultPanel />
      </Grid>
    </Container>
  );
};

export default Dashboard;
