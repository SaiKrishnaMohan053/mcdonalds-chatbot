module.exports = {
  async rewrites() {
    return [
      {
        source: '/api/menu',
        destination: 'http://localhost:5000/menu',
      },
      {
        source: '/api/menu/:id',
        destination: 'http://localhost:5000/menu/:id',
      },
    ]
  },
}