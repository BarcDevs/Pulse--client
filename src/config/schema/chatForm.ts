// The message limit is the server's (CHAT_MESSAGE_MAX_LENGTH in pulse--server)
export default {
    message: {
        maxLength: 2000,
        // The counter turns to a warning once the message is this share of the limit
        warnThreshold: 0.9
    }
}
