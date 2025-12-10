var push = require('web-push');

let vapidKeys = {
    publicKey: 'BKAovP4v_cpa6gQ36Ke-Kj9Uushu-A7-Bb14tlZA6UhxuBLMipjuqzPA62K_KxA8woJ7kXDz1MGrbeFvUA-NsYc',
    privateKey: '3gsSEY1qmmPknwp7hOcYPptPsv-Uj0UWSzRerGxALuE'
};

push.setVapidDetails('mailto:vukmalidzan9@gmail.com', vapidKeys.publicKey, vapidKeys.privateKey );

let sub = {};

push.sendNotification(sub, 'test message');

