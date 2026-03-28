import axios from 'axios';

export default async function handler(req, res) {
    const { imageUrl } = req.query;
    const protocol = req.headers['x-forwarded-proto'];

    try {
        if (protocol == "https") {
            const response = await axios({
                url: imageUrl,
                method: 'GET',
                responseType: 'arraybuffer',
            });

            const data = response.data;

            res.setHeader('Content-Type', 'image/png');
            res.send(data);
        } else {
            res.setHeader('Content-Type', 'image/png');
            res.send(imageUrl);
        }

    } catch (error) {
        res.status(500).json({ error: 'Failed to load image' });
    }
}
