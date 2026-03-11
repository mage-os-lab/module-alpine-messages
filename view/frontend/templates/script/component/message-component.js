document.addEventListener('alpine:init', () => {
    Alpine.data('Messages', () => ({
        messages: [],
        timeout: ALPINE_MESSAGE_COMPONENT_TIMEOUT,
        init() {
            Alpine.effect(() => {
                this.messages = Alpine.store('Message').getMessages();
            });
        },
        hasMessages() {
            return this.messages.length > 0;
        },
        removeMessage() {
            const type = this.$el.getAttribute('data-message-type');
            const text = this.$el.getAttribute('data-message-text');
            Alpine.store('Message').removeMessage(type, text);
        },
    }));
});
