const express = required('express');
const app = express();

const port = process.env.port || 3000;

app.get('/', (req, res) => {
  res.send('🚀 Hello from AWS Elastic Beanstalk!')}
});

app.listen(port, () => {
  console.log(`server running on port ${port}`);
});