import express from 'express';
import renderApi from '@api/render-api';

const app = express();
const PORT = process.env.PORT || 3000;

renderApi.auth(process.env.RENDER_API_KEY);

app.get('/services', (req, res) => {
  renderApi.listServices({ includePreviews: 'true', limit: '20' })
    .then(({ data }) => res.json(data))
    .catch(err => res.status(500).json(err));
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));



