const config = {
  jwtSecret: process.env.JWT_SECRET || 'fa16e6a8ef9b9888ee494886bdb2dde511b77aeb97306a744ee1005a7248bfb9',
  db: {
    uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio'
  }
};

export default config;