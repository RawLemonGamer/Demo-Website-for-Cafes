import express from "express";
import path from "path";
import fs from "fs";
import nodemailer from "nodemailer";
import { createServer as createViteServer } from "vite";

interface ReservationRecord {
  id: string;
  bookingRef: string;
  fullName: string;
  phone: string;
  email?: string;
  date: string;
  time: string;
  guests: number;
  seatingZone: string;
  specialNotes?: string;
  status: 'pending' | 'confirmed' | 'seated' | 'completed' | 'cancelled';
  createdAt: string;
  source?: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const RESERVATIONS_FILE = path.join(DATA_DIR, "reservations.json");
const CONFIG_FILE = path.join(DATA_DIR, "config.json");

// Default notification email (changeable by owner in admin panel/config)
const DEFAULT_NOTIFICATION_EMAIL = process.env.RESERVATION_NOTIFICATION_EMAIL || "silatharva@gmail.com";

// Email Notification Transporter Helper
function createMailTransporter() {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const port = Number(process.env.SMTP_PORT) || 587;

  if (host && user && pass) {
    return nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });
  }

  // Fallback direct JSON transport for development & container environments
  return nodemailer.createTransport({
    jsonTransport: true,
  });
}

// Generate luxury branded HTML email body
function generateReservationEmailHtml(res: ReservationRecord, brandName = "EMBER & OAK") {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Table Reservation - ${brandName}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #0C0C0C; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #F5F2ED;">
  <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #0C0C0C; padding: 40px 10px;">
    <tr>
      <td align="center">
        <table width="600" border="0" cellspacing="0" cellpadding="0" style="max-width: 600px; width: 100%; background-color: #181818; border: 1px solid #8B5E3C40; border-radius: 16px; overflow: hidden; box-shadow: 0 20px 50px rgba(0,0,0,0.8);">
          
          <!-- Header Bar -->
          <tr>
            <td style="background-color: #121212; padding: 24px 32px; border-bottom: 1px solid rgba(255,255,255,0.08); text-align: left;">
              <table width="100%" border="0" cellspacing="0" cellpadding="0">
                <tr>
                  <td>
                    <span style="font-size: 11px; letter-spacing: 0.25em; text-transform: uppercase; color: #8B5E3C; font-weight: 600; display: block; margin-bottom: 4px;">Host & Concierge Dispatch</span>
                    <h1 style="margin: 0; font-size: 22px; font-family: 'Playfair Display', Georgia, serif; color: #F5F2ED; font-weight: 600; letter-spacing: 0.05em;">${brandName}</h1>
                  </td>
                  <td align="right" valign="middle">
                    <span style="background-color: rgba(139,94,60,0.2); border: 1px solid rgba(139,94,60,0.5); color: #8B5E3C; padding: 4px 10px; border-radius: 6px; font-size: 11px; font-weight: 600; letter-spacing: 0.1em; font-family: monospace;">NEW BOOKING</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Main Alert Banner -->
          <tr>
            <td style="padding: 32px 32px 20px 32px;">
              <h2 style="margin: 0 0 8px 0; font-size: 20px; color: #F5F2ED; font-family: 'Playfair Display', Georgia, serif;">New Table Reservation Received</h2>
              <p style="margin: 0; font-size: 13px; color: #A39F99; line-height: 1.6;">
                A guest has just booked a seat via the website. All details have been logged into the host console.
              </p>
            </td>
          </tr>

          <!-- Key Details Grid -->
          <tr>
            <td style="padding: 0 32px 28px 32px;">
              <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #202020; border: 1px solid rgba(255,255,255,0.06); border-radius: 12px; padding: 20px;">
                
                <tr>
                  <td style="padding: 8px 12px; color: #8B5E3C; font-size: 11px; text-transform: uppercase; font-weight: 600; letter-spacing: 0.1em; width: 35%;">Booking Ref</td>
                  <td style="padding: 8px 12px; color: #F5F2ED; font-size: 13px; font-family: monospace; font-weight: 700; letter-spacing: 0.1em;">${res.bookingRef}</td>
                </tr>

                <tr>
                  <td style="padding: 8px 12px; color: #8B5E3C; font-size: 11px; text-transform: uppercase; font-weight: 600; letter-spacing: 0.1em;">Guest Name</td>
                  <td style="padding: 8px 12px; color: #F5F2ED; font-size: 14px; font-weight: 600;">${res.fullName}</td>
                </tr>

                <tr>
                  <td style="padding: 8px 12px; color: #8B5E3C; font-size: 11px; text-transform: uppercase; font-weight: 600; letter-spacing: 0.1em;">Contact Phone</td>
                  <td style="padding: 8px 12px; color: #F5F2ED; font-size: 13px;">
                    <a href="tel:${res.phone}" style="color: #8B5E3C; text-decoration: none; font-weight: 500;">${res.phone}</a>
                  </td>
                </tr>

                ${res.email ? `
                <tr>
                  <td style="padding: 8px 12px; color: #8B5E3C; font-size: 11px; text-transform: uppercase; font-weight: 600; letter-spacing: 0.1em;">Guest Email</td>
                  <td style="padding: 8px 12px; color: #F5F2ED; font-size: 13px;">
                    <a href="mailto:${res.email}" style="color: #8B5E3C; text-decoration: none;">${res.email}</a>
                  </td>
                </tr>
                ` : ''}

                <tr>
                  <td style="padding: 8px 12px; color: #8B5E3C; font-size: 11px; text-transform: uppercase; font-weight: 600; letter-spacing: 0.1em;">Date & Slot</td>
                  <td style="padding: 8px 12px; color: #F5F2ED; font-size: 13px; font-weight: 600;">${res.date} · ${res.time}</td>
                </tr>

                <tr>
                  <td style="padding: 8px 12px; color: #8B5E3C; font-size: 11px; text-transform: uppercase; font-weight: 600; letter-spacing: 0.1em;">Party Size</td>
                  <td style="padding: 8px 12px; color: #F5F2ED; font-size: 13px; font-weight: 600;">${res.guests} Guests</td>
                </tr>

                <tr>
                  <td style="padding: 8px 12px; color: #8B5E3C; font-size: 11px; text-transform: uppercase; font-weight: 600; letter-spacing: 0.1em;">Seating Zone</td>
                  <td style="padding: 8px 12px; color: #8B5E3C; font-size: 13px; font-weight: 500;">${res.seatingZone}</td>
                </tr>

                ${res.specialNotes ? `
                <tr>
                  <td style="padding: 8px 12px; color: #8B5E3C; font-size: 11px; text-transform: uppercase; font-weight: 600; letter-spacing: 0.1em;" valign="top">Special Requests</td>
                  <td style="padding: 8px 12px; color: #D4CEBE; font-size: 12px; font-style: italic; line-height: 1.5;">"${res.specialNotes}"</td>
                </tr>
                ` : ''}

                <tr>
                  <td style="padding: 8px 12px; color: #8B5E3C; font-size: 11px; text-transform: uppercase; font-weight: 600; letter-spacing: 0.1em;">Status</td>
                  <td style="padding: 8px 12px;">
                    <span style="background-color: #103820; color: #4ade80; padding: 3px 8px; border-radius: 4px; font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em;">CONFIRMED</span>
                  </td>
                </tr>

              </table>
            </td>
          </tr>

          <!-- Footer Information -->
          <tr>
            <td style="background-color: #121212; padding: 20px 32px; border-top: 1px solid rgba(255,255,255,0.08); text-align: center;">
              <p style="margin: 0 0 6px 0; font-size: 11px; color: #706B66;">
                This automated dispatch was delivered from your <strong>${brandName}</strong> booking engine.
              </p>
              <p style="margin: 0; font-size: 10px; color: #555555; font-family: monospace;">
                Logged at ${new Date(res.createdAt).toUTCString()} · Source: ${res.source || 'Website'}
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
}

// Dispatch email notification helper
async function dispatchReservationNotification(res: ReservationRecord, targetEmail?: string, brandName = "EMBER & OAK") {
  const savedConfig = readSavedConfig();
  const recipient = targetEmail || savedConfig?.contact?.notificationEmail || savedConfig?.contact?.email || DEFAULT_NOTIFICATION_EMAIL;

  console.log(`[EMAIL DISPATCH] Preparing reservation notification for: ${recipient} (Booking ${res.bookingRef})`);

  try {
    const transporter = createMailTransporter();
    const mailOptions = {
      from: process.env.SMTP_FROM || `"Ember & Oak Host" <no-reply@emberandoak.in>`,
      to: recipient,
      subject: `🛎️ New Reservation [${res.bookingRef}] - ${res.fullName} (${res.guests} guests)`,
      text: `NEW TABLE RESERVATION - ${brandName}
Booking Ref: ${res.bookingRef}
Guest Name: ${res.fullName}
Phone: ${res.phone}
${res.email ? `Email: ${res.email}\n` : ''}Date: ${res.date}
Time: ${res.time}
Guests: ${res.guests}
Seating Zone: ${res.seatingZone}
${res.specialNotes ? `Special Notes: ${res.specialNotes}\n` : ''}
Status: ${res.status.toUpperCase()}
Created: ${res.createdAt}
      `,
      html: generateReservationEmailHtml(res, brandName),
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(`[EMAIL DISPATCH SUCCESS] Delivered to ${recipient}. MessageId: ${info.messageId || 'simulated-ok'}`);
    return { success: true, recipient, messageId: info.messageId || 'simulated-ok' };
  } catch (err: any) {
    console.error(`[EMAIL DISPATCH ERROR] Failed to send email to ${recipient}:`, err?.message || err);
    return { success: false, recipient, error: err?.message || String(err) };
  }
}

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initial sample seed bookings
const SEED_RESERVATIONS: ReservationRecord[] = [
  {
    id: "res_seed_1",
    bookingRef: "EO-8492",
    fullName: "Aarav Sharma",
    phone: "+91 98120 44551",
    date: "Today",
    time: "17:00 (Sunset Golden Hour)",
    guests: 2,
    seatingZone: "Atrium Courtyard",
    specialNotes: "Anniversary table preference near courtyard fountain.",
    status: "confirmed",
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    source: "Website Direct",
  },
  {
    id: "res_seed_2",
    bookingRef: "EO-9104",
    fullName: "Pooja Malhotra",
    phone: "+91 98765 12340",
    date: "Today",
    time: "19:00 (Nocturne Jazz & Candlelight)",
    guests: 4,
    seatingZone: "Mezzanine Library",
    specialNotes: "Pairing session with pour-overs requested.",
    status: "pending",
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
    source: "Website Direct",
  },
  {
    id: "res_seed_3",
    bookingRef: "EO-7721",
    fullName: "Vikram Singhania",
    phone: "+91 99988 77665",
    date: "Tomorrow",
    time: "08:30 (Morning Dawn Ritual)",
    guests: 3,
    seatingZone: "The Slow Bar Counter",
    specialNotes: "Private business breakfast.",
    status: "confirmed",
    createdAt: new Date(Date.now() - 3600000 * 12).toISOString(),
    source: "Website Direct",
  },
];

function readReservations(): ReservationRecord[] {
  try {
    if (fs.existsSync(RESERVATIONS_FILE)) {
      const data = fs.readFileSync(RESERVATIONS_FILE, "utf-8");
      return JSON.parse(data);
    }
  } catch (err) {
    console.error("Error reading reservations file, using seed:", err);
  }
  // Initialize with seed
  saveReservations(SEED_RESERVATIONS);
  return SEED_RESERVATIONS;
}

function saveReservations(reservations: ReservationRecord[]) {
  try {
    fs.writeFileSync(RESERVATIONS_FILE, JSON.stringify(reservations, null, 2), "utf-8");
  } catch (err) {
    console.error("Error writing reservations file:", err);
  }
}

function readSavedConfig(): any | null {
  try {
    if (fs.existsSync(CONFIG_FILE)) {
      const data = fs.readFileSync(CONFIG_FILE, "utf-8");
      return JSON.parse(data);
    }
  } catch (err) {
    console.error("Error reading custom config file:", err);
  }
  return null;
}

function saveCustomConfig(config: any) {
  try {
    fs.writeFileSync(CONFIG_FILE, JSON.stringify(config, null, 2), "utf-8");
  } catch (err) {
    console.error("Error writing custom config file:", err);
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // ----------------------------------------------------
  // API Routes (FIRST)
  // ----------------------------------------------------

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // GET all reservations
  app.get("/api/reservations", (req, res) => {
    const reservations = readReservations();
    res.json({
      success: true,
      count: reservations.length,
      reservations: reservations.sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      ),
    });
  });

  // POST create a new reservation (Book a Seat) & send email alert
  app.post("/api/reservations", async (req, res) => {
    const { fullName, phone, email, date, time, guests, seatingZone, specialNotes, notificationEmail } = req.body;

    if (!fullName || !phone) {
      return res.status(400).json({
        success: false,
        error: "Full name and mobile number are required.",
      });
    }

    const bookingRef = req.body.bookingRef || `EO-${Math.floor(1000 + Math.random() * 9000)}`;
    const newReservation: ReservationRecord = {
      id: req.body.id || `res_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      bookingRef,
      fullName: String(fullName).trim(),
      phone: String(phone).trim(),
      email: email ? String(email).trim() : undefined,
      date: date || "Today",
      time: time || "17:00 (Sunset Golden Hour)",
      guests: Number(guests) || 2,
      seatingZone: seatingZone || "Main Dining Hall",
      specialNotes: specialNotes ? String(specialNotes).trim() : "",
      status: req.body.status || "confirmed",
      createdAt: req.body.createdAt || new Date().toISOString(),
      source: req.body.source || "Website Direct (Online Booking)",
    };

    const currentReservations = readReservations();
    // Check if duplicate id already exists from client-side firestore
    const existingIdx = currentReservations.findIndex(r => r.id === newReservation.id || r.bookingRef === newReservation.bookingRef);
    if (existingIdx >= 0) {
      currentReservations[existingIdx] = newReservation;
    } else {
      currentReservations.unshift(newReservation);
    }
    saveReservations(currentReservations);

    console.log(`[BOOKING CREATED] ${newReservation.bookingRef} - ${newReservation.fullName} (${newReservation.guests} guests) for ${newReservation.date} ${newReservation.time}`);

    // Asynchronously dispatch email notification with all details
    const emailResult = await dispatchReservationNotification(newReservation, notificationEmail);

    res.status(201).json({
      success: true,
      message: "Reservation confirmed successfully and notification dispatched.",
      reservation: newReservation,
      emailDispatch: emailResult,
    });
  });

  // POST explicit email notification trigger for client-side Firestore creations
  app.post("/api/notifications/reservation-email", async (req, res) => {
    const { reservation, notificationEmail, brandName } = req.body;
    if (!reservation || !reservation.fullName || !reservation.phone) {
      return res.status(400).json({ success: false, error: "Valid reservation object required." });
    }

    const emailResult = await dispatchReservationNotification(reservation, notificationEmail, brandName);
    res.json({
      success: emailResult.success,
      recipient: emailResult.recipient,
      messageId: emailResult.messageId,
      error: emailResult.error,
    });
  });

  // POST send a test notification email to verify deliverability
  app.post("/api/notifications/test-email", async (req, res) => {
    const { targetEmail, brandName } = req.body;
    const recipient = targetEmail || DEFAULT_NOTIFICATION_EMAIL;

    const sampleRes: ReservationRecord = {
      id: `test_${Date.now()}`,
      bookingRef: `EO-TEST-${Math.floor(100 + Math.random() * 900)}`,
      fullName: "Atharva (Sample VIP Guest)",
      phone: "+91 98765 00000",
      email: "guest.test@example.com",
      date: "Today",
      time: "19:00 (Nocturne Jazz & Candlelight)",
      guests: 4,
      seatingZone: "Atrium Courtyard & Water Sanctuary",
      specialNotes: "Test booking to verify automated email dispatch to owner.",
      status: "confirmed",
      createdAt: new Date().toISOString(),
      source: "Owner Admin Verification Test",
    };

    const emailResult = await dispatchReservationNotification(sampleRes, recipient, brandName || "EMBER & OAK");
    res.json({
      success: emailResult.success,
      recipient: emailResult.recipient,
      messageId: emailResult.messageId,
      error: emailResult.error,
      preview: {
        subject: `🛎️ New Reservation [${sampleRes.bookingRef}] - ${sampleRes.fullName}`,
        sentTo: recipient,
        sampleData: sampleRes,
      }
    });
  });

  // PATCH update reservation status or details
  app.patch("/api/reservations/:id", (req, res) => {
    const { id } = req.params;
    const { status, specialNotes, seatingZone, guests } = req.body;

    const reservations = readReservations();
    const index = reservations.findIndex((r) => r.id === id || r.bookingRef === id);

    if (index === -1) {
      return res.status(404).json({ success: false, error: "Reservation not found" });
    }

    if (status) reservations[index].status = status;
    if (specialNotes !== undefined) reservations[index].specialNotes = specialNotes;
    if (seatingZone) reservations[index].seatingZone = seatingZone;
    if (guests) reservations[index].guests = Number(guests);

    saveReservations(reservations);

    res.json({
      success: true,
      message: "Reservation updated successfully.",
      reservation: reservations[index],
    });
  });

  // DELETE a reservation
  app.delete("/api/reservations/:id", (req, res) => {
    const { id } = req.params;
    const reservations = readReservations();
    const updated = reservations.filter((r) => r.id !== id && r.bookingRef !== id);

    if (updated.length === reservations.length) {
      return res.status(404).json({ success: false, error: "Reservation not found" });
    }

    saveReservations(updated);
    res.json({ success: true, message: "Reservation deleted successfully." });
  });

  // GET stats for admin dashboard
  app.get("/api/stats", (req, res) => {
    const reservations = readReservations();
    const totalBookings = reservations.length;
    const confirmedBookings = reservations.filter((r) => r.status === "confirmed").length;
    const pendingBookings = reservations.filter((r) => r.status === "pending").length;
    const totalGuests = reservations.reduce((sum, r) => sum + (r.guests || 1), 0);
    const todayBookings = reservations.filter((r) => r.date === "Today").length;

    res.json({
      success: true,
      stats: {
        totalBookings,
        todayBookings,
        totalGuests,
        confirmedBookings,
        pendingBookings,
      },
    });
  });

  // GET custom saved config
  app.get("/api/config", (req, res) => {
    const customConfig = readSavedConfig();
    res.json({
      success: true,
      hasCustomConfig: !!customConfig,
      config: customConfig,
    });
  });

  // POST save custom config (for buyer rebranding)
  app.post("/api/config", (req, res) => {
    const { config } = req.body;
    if (!config) {
      return res.status(400).json({ success: false, error: "Config payload required." });
    }
    saveCustomConfig(config);
    console.log(`[CONFIG SAVED] Rebranded to: ${config?.brand?.name || 'Custom Brand'}`);
    res.json({
      success: true,
      message: "Brand configuration saved to backend successfully.",
      config,
    });
  });

  // POST reset config to factory default
  app.post("/api/config/reset", (req, res) => {
    try {
      if (fs.existsSync(CONFIG_FILE)) {
        fs.unlinkSync(CONFIG_FILE);
      }
    } catch (e) {
      console.error(e);
    }
    res.json({ success: true, message: "Configuration reset to default template." });
  });

  // ----------------------------------------------------
  // Vite Middleware Integration
  // ----------------------------------------------------
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`⚡ Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
