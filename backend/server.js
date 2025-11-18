const app=require('./app'); // Import the Express app
// const app=require('express')(); // Import Express app
const PORT =  3001; // Use environment port or default 5000
app.get('/', (req, res) => {
  res.send('<h3>Server is running</h3>');
});
app.listen(PORT, (req,res) => {
 
  console.log(`Server listening on port ${PORT}`); // Log that server is running
});
