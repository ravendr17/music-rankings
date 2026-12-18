import express from 'express';

const app = express();

const port = process.env.PORT || 3000;

app.get('/', (_, res) => {
  res.json({message: "Music Ranker"});
});

app.listen(port, () => {
  console.log(`Server is running on PORT ${port}`)
});