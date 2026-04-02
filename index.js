const express = require('express');
const cors = require('cors');
const db = require('./config/db');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes

// USER ROUTES
app.post('/api/users/register', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }

  const query = 'INSERT INTO user (username, password) VALUES (?, ?)';
  db.query(query, [username, password], (err, result) => {
    if (err) {
      console.error('Error registering user:', err);
      return res.status(500).json({ message: 'Error registering user' });
    }
    res.status(201).json({ message: 'User registered successfully' });
  });
});

app.post('/api/users/login', (req, res) => {
  const { username, password } = req.body;

  const query = 'SELECT * FROM user WHERE username = ? AND password = ?';
  db.query(query, [username, password], (err, result) => {
    if (err) {
      console.error('Error logging in:', err);
      return res.status(500).json({ message: 'Error logging in' });
    }
    if (result.length > 0) {
      res.status(200).json({ message: 'Login successful', user: result[0] });
    } else {
      res.status(401).json({ message: 'Invalid credentials' });
    }
  });
});

// SERVICES ROUTES
app.post('/api/services', (req, res) => {
  const { ServiceCode, ServiceName, ServicePrice } = req.body;

  if (!ServiceCode || !ServiceName || !ServicePrice) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const query = 'INSERT INTO services (ServiceCode, ServiceName, ServicePrice) VALUES (?, ?, ?)';
  db.query(query, [ServiceCode, ServiceName, ServicePrice], (err, result) => {
    if (err) {
      console.error('Error inserting service:', err);
      return res.status(500).json({ message: 'Error inserting service' });
    }
    res.status(201).json({ message: 'Service inserted successfully', data: result });
  });
});

app.get('/api/services', (req, res) => {
  const query = 'SELECT * FROM services';
  db.query(query, (err, result) => {
    if (err) {
      console.error('Error fetching services:', err);
      return res.status(500).json({ message: 'Error fetching services' });
    }
    res.status(200).json({ data: result });
  });
});

// CAR ROUTES
app.post('/api/cars', (req, res) => {
  const { PlateNumber, type, Model, ManufacturingYear, DriverPhone, MechanicName } = req.body;

  if (!PlateNumber || !type || !Model || !ManufacturingYear || !DriverPhone || !MechanicName) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const query = 'INSERT INTO car (PlateNumber, type, Model, ManufacturingYear, DriverPhone, MechanicName) VALUES (?, ?, ?, ?, ?, ?)';
  db.query(query, [PlateNumber, type, Model, ManufacturingYear, DriverPhone, MechanicName], (err, result) => {
    if (err) {
      console.error('Error inserting car:', err);
      return res.status(500).json({ message: 'Error inserting car' });
    }
    res.status(201).json({ message: 'Car inserted successfully', data: result });
  });
});

app.get('/api/cars', (req, res) => {
  const query = 'SELECT * FROM car';
  db.query(query, (err, result) => {
    if (err) {
      console.error('Error fetching cars:', err);
      return res.status(500).json({ message: 'Error fetching cars' });
    }
    res.status(200).json({ data: result });
  });
});

// SERVICE RECORD ROUTES
app.post('/api/service-records', (req, res) => {
  const { RecordNumber, ServiceDate, PlateNumber, ServiceCode } = req.body;

  if (!RecordNumber || !ServiceDate || !PlateNumber || !ServiceCode) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const query = 'INSERT INTO servicerecord (RecordNumber, ServiceDate, PlateNumber, ServiceCode) VALUES (?, ?, ?, ?)';
  db.query(query, [RecordNumber, ServiceDate, PlateNumber, ServiceCode], (err, result) => {
    if (err) {
      console.error('Error inserting service record:', err);
      return res.status(500).json({ message: 'Error inserting service record' });
    }
    res.status(201).json({ message: 'Service record inserted successfully', data: result });
  });
});

app.get('/api/service-records', (req, res) => {
  const query = 'SELECT * FROM servicerecord';
  db.query(query, (err, result) => {
    if (err) {
      console.error('Error fetching service records:', err);
      return res.status(500).json({ message: 'Error fetching service records' });
    }
    res.status(200).json({ data: result });
  });
});

app.put('/api/service-records/:RecordNumber', (req, res) => {
  const { RecordNumber } = req.params;
  const { ServiceDate, PlateNumber, ServiceCode } = req.body;

  const query = 'UPDATE servicerecord SET ServiceDate = ?, PlateNumber = ?, ServiceCode = ? WHERE RecordNumber = ?';
  db.query(query, [ServiceDate, PlateNumber, ServiceCode, RecordNumber], (err, result) => {
    if (err) {
      console.error('Error updating service record:', err);
      return res.status(500).json({ message: 'Error updating service record' });
    }
    res.status(200).json({ message: 'Service record updated successfully' });
  });
});

app.delete('/api/service-records/:RecordNumber', (req, res) => {
  const { RecordNumber } = req.params;

  const query = 'DELETE FROM servicerecord WHERE RecordNumber = ?';
  db.query(query, [RecordNumber], (err, result) => {
    if (err) {
      console.error('Error deleting service record:', err);
      return res.status(500).json({ message: 'Error deleting service record' });
    }
    res.status(200).json({ message: 'Service record deleted successfully' });
  });
});

//  PAYMENT ROUTES
app.post('/api/payments', (req, res) => {
  const { PaymentNumber, AmountPaid, PaymentDate, RecordNumber } = req.body;

  if (!PaymentNumber || !AmountPaid || !PaymentDate || !RecordNumber) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const query = 'INSERT INTO payment (PaymentNumber, AmountPaid, PaymentDate, RecordNumber) VALUES (?, ?, ?, ?)';
  db.query(query, [PaymentNumber, AmountPaid, PaymentDate, RecordNumber], (err, result) => {
    if (err) {
      console.error('Error inserting payment:', err);
      return res.status(500).json({ message: 'Error inserting payment' });
    }
    res.status(201).json({ message: 'Payment inserted successfully', data: result });
  });
});

app.get('/api/payments', (req, res) => {
  const query = 'SELECT * FROM payment';
  db.query(query, (err, result) => {
    if (err) {
      console.error('Error fetching payments:', err);
      return res.status(500).json({ message: 'Error fetching payments' });
    }
    res.status(200).json({ data: result });
  });
});

// REPORTS ROUTE
app.get('/api/reports/daily', (req, res) => {
  const query = `
    SELECT 
      sr.RecordNumber,
      c.PlateNumber,
      s.ServiceName,
      p.AmountPaid,
      p.PaymentDate
    FROM servicerecord sr
    JOIN car c ON sr.PlateNumber = c.PlateNumber
    JOIN services s ON sr.ServiceCode = s.ServiceCode
    LEFT JOIN payment p ON sr.RecordNumber = p.RecordNumber
    ORDER BY p.PaymentDate DESC
  `;
  db.query(query, (err, result) => {
    if (err) {
      console.error('Error fetching daily report:', err);
      return res.status(500).json({ message: 'Error fetching daily report' });
    }
    res.status(200).json({ data: result });
  });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
