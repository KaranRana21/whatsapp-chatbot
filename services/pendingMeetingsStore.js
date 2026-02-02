/**
 * In-memory store for pending meeting confirmations
 * Keyed by WhatsApp sender number
 */

const pendingMeetings = new Map();

function setPendingMeeting(from, meetingData) {
  pendingMeetings.set(from, {
    meetingData,
    createdAt: Date.now()
  });
}

function getPendingMeeting(from) {
  return pendingMeetings.get(from);
}

function clearPendingMeeting(from) {
  pendingMeetings.delete(from);
}

module.exports = {
  setPendingMeeting,
  getPendingMeeting,
  clearPendingMeeting
};
