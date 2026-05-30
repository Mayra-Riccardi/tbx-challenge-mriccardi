 module.exports = {
    PORT: process.env.PORT || 3000,
    EXTERNAL_API: {
      BASE_URL: process.env.EXTERNAL_API_URL || 'https://echo-serv.tbxnet.com/v1',
      API_KEY: process.env.EXTERNAL_API_KEY  || 'aSuperSecretKey',
      TIMEOUT: 5000
    }
  };