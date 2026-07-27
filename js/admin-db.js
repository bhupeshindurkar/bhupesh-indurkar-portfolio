/**
 * Modern Database Manager for Portfolio using Firebase v10+ ES Modules.
 * Exposes core submission functions to global window context for static pages.
 */
(function () {
    const DB_KEYS = {
        MESSAGES: 'portfolio_messages',
        LEADS: 'portfolio_chatbot_leads',
        PORTFOLIO_CONTENT: 'portfolio_content_data'
    };

    let dbInstance = null;

    // Load Firebase configurations dynamically
    const initPromise = import('./firebase-config.js')
        .then(module => {
            dbInstance = module.db;
            console.log('[PortfolioDB] Firebase Firestore loaded successfully.');
            return dbInstance;
        })
        .catch(err => {
            console.error('[PortfolioDB] Failed to load Firebase config module:', err);
        });

    // Expose database manager to window global scope
    window.portfolioDB = {
        isFirebaseEnabled: function () {
            return !!dbInstance;
        },

        saveMessage: async function (name, email, subject, message) {
            const timestamp = new Date().toISOString();
            const messageData = {
                name: name,
                email: email,
                subject: subject || 'No Subject',
                message: message,
                status: 'unread'
            };

            // 1. Save to LocalStorage (Fallback/Cache)
            try {
                const localMessages = JSON.parse(localStorage.getItem(DB_KEYS.MESSAGES) || '[]');
                localMessages.unshift({ id: 'local_' + Date.now(), ...messageData, timestamp });
                localStorage.setItem(DB_KEYS.MESSAGES, JSON.stringify(localMessages));
            } catch (e) {
                console.error('[PortfolioDB] Local Storage save failed:', e);
            }

            // 2. Save to Firebase Firestore
            await initPromise;
            if (dbInstance) {
                try {
                    const { collection, addDoc, serverTimestamp } = await import("https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js");
                    await addDoc(collection(dbInstance, 'messages'), {
                        ...messageData,
                        timestamp: serverTimestamp()
                    });
                    console.log('[PortfolioDB] Message synchronized to Firestore.');
                } catch (error) {
                    console.error('[PortfolioDB] Firestore sync failed:', error);
                }
            }
        },

        saveChatbotLead: async function (name, email) {
            const timestamp = new Date().toISOString();
            const leadData = {
                name: name,
                email: email
            };

            // 1. Save to LocalStorage (Fallback/Cache)
            try {
                const localLeads = JSON.parse(localStorage.getItem(DB_KEYS.LEADS) || '[]');
                localLeads.unshift({ id: 'local_' + Date.now(), ...leadData, timestamp });
                localStorage.setItem(DB_KEYS.LEADS, JSON.stringify(localLeads));
            } catch (e) {
                console.error('[PortfolioDB] Local Storage save failed:', e);
            }

            // 2. Save to Firebase Firestore
            await initPromise;
            if (dbInstance) {
                try {
                    const { collection, addDoc, serverTimestamp } = await import("https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js");
                    await addDoc(collection(dbInstance, 'leads'), {
                        ...leadData,
                        timestamp: serverTimestamp()
                    });
                    console.log('[PortfolioDB] Chatbot lead synchronized to Firestore.');
                } catch (error) {
                    console.error('[PortfolioDB] Firestore sync failed for lead:', error);
                }
            }
        },

        saveChatbotMessage: async function (name, email, sender, text) {
            const timestamp = new Date().toISOString();
            const messageData = {
                name: name || 'Anonymous',
                email: email || 'anonymous@visitor.com',
                sender: sender,
                text: text
            };

            // 1. Save to LocalStorage (Fallback/Cache)
            try {
                const localChatMsgs = JSON.parse(localStorage.getItem('portfolio_chatbot_messages') || '[]');
                localChatMsgs.push({ id: 'local_' + Date.now(), ...messageData, timestamp });
                localStorage.setItem('portfolio_chatbot_messages', JSON.stringify(localChatMsgs));
            } catch (e) {
                console.error('[PortfolioDB] Local Storage chatbot message save failed:', e);
            }

            // 2. Save to Firebase Firestore
            await initPromise;
            if (dbInstance) {
                try {
                    const { collection, addDoc, serverTimestamp } = await import("https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js");
                    await addDoc(collection(dbInstance, 'chatbot_messages'), {
                        ...messageData,
                        timestamp: serverTimestamp()
                    });
                    console.log('[PortfolioDB] Chatbot message synchronized to Firestore.');
                } catch (error) {
                    console.error('[PortfolioDB] Firestore sync failed for chatbot message:', error);
                }
            }
        },

        getPortfolioData: async function () {
            await initPromise;
            if (dbInstance) {
                try {
                    const { doc, getDoc } = await import("https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js");
                    const docRef = doc(dbInstance, "content", "portfolio");
                    const docSnap = await getDoc(docRef);
                    if (docSnap.exists()) {
                        const cloudData = docSnap.data();
                        try {
                            localStorage.setItem(DB_KEYS.PORTFOLIO_CONTENT, JSON.stringify(cloudData));
                        } catch (err) {}
                        return cloudData;
                    }
                } catch (e) {
                    console.error("Failed to fetch portfolio content data from Firestore:", e);
                }
            }
            const localData = localStorage.getItem(DB_KEYS.PORTFOLIO_CONTENT);
            return localData ? JSON.parse(localData) : null;
        },

        savePortfolioData: async function (data) {
            try {
                localStorage.setItem(DB_KEYS.PORTFOLIO_CONTENT, JSON.stringify(data));
            } catch (e) {
                console.error('[PortfolioDB] Local Storage save failed:', e);
            }

            await initPromise;
            if (dbInstance) {
                try {
                    const { doc, setDoc } = await import("https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js");
                    const docRef = doc(dbInstance, "content", "portfolio");
                    await setDoc(docRef, data);
                    console.log('[PortfolioDB] Portfolio content synchronized to Firestore.');
                } catch (e) {
                    console.error("Failed to save portfolio content data to Firestore:", e);
                }
            }
        }
    };
})();
