import { getAuth } from 'firebase/auth';
import app from '../Firebase/firebase.init';

// Uploads an image file to our own server and resolves with its public URL.
// The image is scaled down in the browser first so uploads stay small and fast.
const MAX_SIZE = 1000;

const fileToDataUrl = file => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Could not read the image file'));
    reader.readAsDataURL(file);
});

const resize = dataUrl => new Promise(resolve => {
    const img = new Image();
    img.onload = () => {
        const scale = Math.min(1, MAX_SIZE / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#fff'; // transparent PNGs become white, not black, as JPEG
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.85));
    };
    img.onerror = () => resolve(dataUrl); // not decodable here: let the server validate it
    img.src = dataUrl;
});

export const uploadImage = async file => {
    if (!file) throw new Error('Please choose an image');
    if (!file.type?.startsWith('image/')) throw new Error('Please choose an image file');
    const image = await resize(await fileToDataUrl(file));
    const currentUser = getAuth(app).currentUser;
    if (!currentUser) throw new Error('Please sign in to upload images');
    const res = await fetch(`${process.env.REACT_APP_server_url}/images`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', authorization: `bearer ${await currentUser.getIdToken()}` },
        body: JSON.stringify({ image }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data?.url) throw new Error(data?.message || 'Image upload failed');
    return data.url;
};
