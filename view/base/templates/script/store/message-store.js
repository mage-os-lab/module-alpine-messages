document.addEventListener('alpine:init', () => {
    Alpine.store('Message', {
        messages: [],
        fetchLocalStorage: !!ALPINE_MESSAGE_STORE_FETCH_LOCAL_STORAGE,
        fetchCookies: !!ALPINE_MESSAGE_STORE_FETCH_COOKIES,
        init() {
            if (!this.fetchLocalStorage) {
                return;
            }

            document.addEventListener('alpine-store:localstorage:init', async () => {
                const messageSection = await Alpine.store('LocalStorage').get('messages');
                if (messageSection && messageSection.messages) {
                    this.messages = [...this.messages, ...messageSection.messages];
                    this.reset();
                }
            }, { once: true });
        },
        getMessages() {
            const cookieMessages = this.getCookieMessages();
            if (cookieMessages.length > 0) {
                this.messages = [...this.messages, ...cookieMessages];
                MageCookies.remove('mage-messages');
            }

            return this.messages;
        },
        getCookieMessages() {
            if (!this.fetchCookies) {
                return [];
            }

            const cookieMessages = MageCookies.get('mage-messages') || [];
            if (!cookieMessages instanceof Array) {
                MageCookies.remove('mage-messages');
                return [];
            }

            return cookieMessages;
        },
        addMessage(type, text) {
            this.messages.push({type, text});
        },
        removeMessage(type, text) {
            this.messages = this.messages.filter(message => {
                return !(message.type === type && message.text === text);
            });
        },
        async saveMessage(type, text) {
            const messages = await this.getMessagesFromStore();
            messages.push({type, text});
            this.setMessageInStore(messages);
        },
        addErrorMessage(text) {
            this.addMessage('error', text);
        },
        addWarningMessage(text) {
            this.addMessage('warning', text);
        },
        addSuccessMessage(text) {
            this.addMessage('success', text);
        },
        addNoticeMessage(text) {
            this.addMessage('notice', text);
        },
        reset() {
            Alpine.store('LocalStorage').set('messages', {
                data_id: Alpine.store('LocalStorage').getNewSectionLifetime(),
                messages: []
            });
        },
        async getMessagesFromStore() {
            const messagesSection = await Alpine.store('LocalStorage').get('messages');
            return messagesSection && messagesSection.messages ? messagesSection.messages : [];
        },
        setMessageInStore(messages) {
            Alpine.store('LocalStorage').set('messages', {
                data_id: Alpine.store('LocalStorage').getNewSectionLifetime(),
                messages
            });
        }
    });
});
