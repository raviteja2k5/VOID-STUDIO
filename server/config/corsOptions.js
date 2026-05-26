const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  'http://localhost:5175',
  'http://localhost:3000'
];

export const corsOptions = {
  origin: (origin, callback) => {
    // Allow requests with no origin (like curl, postman)
    if (!origin) return callback(null, true);
    
    // Check if origin is in the allowed list or is a local development origin
    if (
      allowedOrigins.includes(origin) || 
      origin.startsWith('http://localhost:') || 
      origin.startsWith('http://127.0.0.1:')
    ) {
      return callback(null, true);
    }
    
    return callback(new Error('Not allowed by CORS'));
  },
  credentials: true,
  optionsSuccessStatus: 200,
};
