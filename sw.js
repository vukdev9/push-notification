self.addEventListener('push', (e) => {
    let options = {
        body: "Push Notification"
    }
    e.waitUntil(self.registration.showNotification('Hello world!', options))
});