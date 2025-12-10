var push = require('web-push');

let vapidKeys = {
    publicKey: 'BKAovP4v_cpa6gQ36Ke-Kj9Uushu-A7-Bb14tlZA6UhxuBLMipjuqzPA62K_KxA8woJ7kXDz1MGrbeFvUA-NsYc',
    privateKey: '3gsSEY1qmmPknwp7hOcYPptPsv-Uj0UWSzRerGxALuE'
};

push.setVapidDetails('mailto:vukmalidzan9@gmail.com', vapidKeys.publicKey, vapidKeys.privateKey);

let sub = {
    "endpoint": "https://fcm.googleapis.com/wp/dCSeWm7xwUc:APA91bE4crl7b8k3ukZmQfZn2ehiQTx3K9-CDrHacijXOrMVwuDtjPNGxBD-zVsW-8W8nPfEk0kpOllX2Nn27Z0UcXvLrvVVGIhhqXqRt7A8W4iWUmY8Jgz0XL5sqgQUS_Da3wrCTz10",
    "expirationTime": null,
    "keys": {
        "p256dh": "BBHb4FFvs6MrvsKvbAYq5rm9IDRZ8mDtM2XqcmavkecPnP3eJwmuTlEQOQg-Gbpx5q0vkUVX6dkwL_pyumN-nLg",
        "auth": "VxlCdmp8WdfdPvqCYcXNCA"
    }
};

push.sendNotification(sub, 'test message');


