const twilio = require("twilio");

let twilioClient = null;

// Initialize Twilio client if credentials are available
if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN && process.env.TWILIO_PHONE_NUMBER) {
  twilioClient = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
}

async function sendSMS(to, message) {
  if (!twilioClient) {
    console.warn("Twilio n'est pas configuré. SMS non envoyé.");
    return { success: false, message: "Twilio non configuré" };
  }

  try {
    const result = await twilioClient.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: to
    });
    console.log(`SMS envoyé avec succès: ${result.sid}`);
    return { success: true, sid: result.sid };
  } catch (error) {
    console.error("Erreur lors de l'envoi du SMS:", error.message);
    return { success: false, error: error.message };
  }
}

async function notifyAppointmentConfirmation(telephone, appointmentDetails) {
  const { clinique, specialite, date, heureDebut } = appointmentDetails;
  const message = `Votre rendez-vous à ${clinique} pour ${specialite} est confirmé le ${date} à ${heureDebut}.`;
  return await sendSMS(telephone, message);
}

async function notifyAppointmentStatusChange(telephone, status, appointmentDetails) {
  const { clinique, date, heureDebut } = appointmentDetails;
  const statusText = status === "validé" ? "validé" : "refusé";
  const message = `Votre rendez-vous à ${clinique} le ${date} à ${heureDebut} a été ${statusText}.`;
  return await sendSMS(telephone, message);
}

module.exports = {
  sendSMS,
  notifyAppointmentConfirmation,
  notifyAppointmentStatusChange
};