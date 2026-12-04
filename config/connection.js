module.exports = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'photoapp',
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || 'photo_app'
};
