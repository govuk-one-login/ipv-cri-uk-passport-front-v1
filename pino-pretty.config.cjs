module.exports = {
  messageKey: "message",
  messageFormat: (log, messageKey) => String(log[messageKey] ?? "")
};
