const sentiments = ['pos', 'neg', 'neutral'];

const getSentiment = async (text) => {
  // this will call Azure Cognitive Services to analyze the sentiment of the text
  console.log(text);
  return sentiments[Math.floor(Math.random() * sentiments.length)];
};

export default getSentiment;
