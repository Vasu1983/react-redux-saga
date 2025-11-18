const express = require("express"); // Import Express for routing
const router = express.Router(); // Create router instance
const jwt = require('jsonwebtoken'); // Import jsonwebtoken for token generation  
const Item = require("../models/Item"); // Import Item model
const dotenv = require('dotenv');
const bcrypt=require('bcrypt');

dotenv.config(); 

router.post('/securePassword',   async (req, res) => {
  try{
    req.headers['content-type']='application/json'; 
   const { username,password } = req.body; // Extract title and description from request body
   const role=req.cookies['role'];
     const secpassword=await bcrypt.hash(password,await bcrypt.genSalt(10) );
  console.log('Secured Password:',secpassword );
  // console.log(res.json({'username':username, 'Password':password, 'Hashed Password':secpassword,'Role':role}));
  res.json({'username':username, 'Password':password, 'Hashed Password':secpassword,'cookies':req.cookies   });
  
  }
  catch(err){
    res.status(500).json({ error: err.message });
  } 
});
router.get('/getToken', (req, res) => {
  const JWT_SECRET = process.env.JWT_SECRET || 'nishu-monu';
  try {
    const payload = { user: 'itsmevasu' };
    const options = { expiresIn: '1h' }; // Token expires in 1 hour
     // res.json({ token }); res.send(token);
    const token = jwt.sign(payload, JWT_SECRET, options);
    res.cookie('token', token, { httpOnly: false });
    // if httpOnly: true is included in the options, the cookie cannot be accessed by client-side JavaScript (e.g., document.cookie). 
    // This is a security measure to prevent XSS attacks.
    res.send(token);
  } catch (error) {
    console.error('Error generating token:', error);
    res.status(500).json({ message: 'Error generating token' });
  }
});

router.get('/verifyToken', (req, res) => {
  const JWT_SECRET = process.env.JWT_SECRET || 'nishu-monu';
  // const token=req.get('Cookie');
  const token = req.get('Cookie').split('=')[1].split(';')[0]; // Assuming token is stored in a cookie named 'token'
  console.log('Token from cookie:', token);
  // Error [ERR_HTTP_HEADERS_SENT]: Cannot set headers after they are sent to the client
  // Reason :res.end () ended the response, but still trying to send response below, so moving res.end() to the last is solution for fixing error
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    res.json({ valid: true, token, decoded });
  } catch (error) {
    res.json({ valid: false, message: 'Invalid token' });
  }
      res.end();
});
// POST /api/items to create a new item
router.post("/", async (req, res) => {
  const { title, description } = req.body; // Extract title and description from request body
  console.log("Post called");
  try {
    const item = new Item({ title, description }); // Create new Item document instance
    const saved = await item.save(); // Save to MongoDB collection
    res.json(saved); // Respond with the saved item JSON
  } catch (err) {
    res.status(500).json({ error: err.message }); // On error, respond with 500 and error message
  }
});

// GET /api/items endpoint to get paginated list of items
router.get("/", async (req, res) => {
  res.setHeader('Set-Cookie','username=Vasu');
  res.cookie('role','admin');
  const { page = 1, limit = 10 } = req.query; // Extract page and limit from query params with defaults
  try {
    const items = await Item.find() // Query MongoDB for items
      .sort({ _id: -1 }) // Sort by descending _id to get newest items first
      .skip((page - 1) * limit) // Skip items for pagination offset
      .limit(Number(limit)); // Limit number of items per page
      res.cookie('endstatus','true');
    res.json(items); // Respond with array of items
    
  } catch (err) {
    res.status(500).json({ error: err.message }); // Respond with error if any
  }
  
});
// DELETE /api/items/:id - delete item by ID
router.delete("/:id", async (req, res) => {
  try {
    await Item.findByIdAndDelete(req.params.id);
    console.log('Deleted item with id:', req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router; // Export router for app to use
