require('dotenv').config();
const connectDB = require('./db');
const express = require('express');
const graphql = require('express-graphql').graphqlHTTP;
const schema = require('./schema');
const PORT = process.env.PORT || 5000;

const app = express();
app.use('/graphql', graphql({
    schema,
    graphiql: true
}));

app.get('/', (req, res) => {
  res.send('Server is running. Open /graphql for GraphQL endpoint.');
});



connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Listening on port ${PORT}`);
  });
});
