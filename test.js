const mongoose = require('mongoose');
mongoose.connect('mongodb+srv://Nandhini:Sivani06Diya@cluster0.v2elwye.mongodb.net/nandhini-portfolio?retryWrites=true&w=majority&appName=Cluster0')
  .then(() => { console.log('CONNECTED'); process.exit(0); })
  .catch(e => { console.log('ERROR:', e.message); process.exit(1); });
