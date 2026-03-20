function ResultCard({ result }) {
  return (
    <div style={{ border: '1px solid #ccc', padding: '20px', marginTop: '20px' }}>
      <h2>Summary</h2>
      <p>{result.summary}</p>
      <h2>Key Points</h2>
      <ul>
        {result.keyPoints.map((point, index) => (
          <li key={index}>{point}</li>
        ))}
      </ul>
      <h2>Sentiment</h2>
      <p>{result.sentiment}</p>
    </div>
  );
}

export default ResultCard;