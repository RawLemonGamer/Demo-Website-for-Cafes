import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

interface ReservationRecord {
  id: string;
  bookingRef: string;
  fullName: string;
  phone: string;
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

  // POST create a new reservation (Book a Seat)
  app.post("/api/reservations", (req, res) => {
    const { fullName, phone, date, time, guests, seatingZone, specialNotes } = req.body;

    if (!fullName || !phone) {
      return res.status(400).json({
        success: false,
        error: "Full name and mobile number are required.",
      });
    }

    const bookingRef = `EO-${Math.floor(1000 + Math.random() * 9000)}`;
    const newReservation: ReservationRecord = {
      id: `res_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
      bookingRef,
      fullName: String(fullName).trim(),
      phone: String(phone).trim(),
      date: date || "Today",
      time: time || "17:00 (Sunset Golden Hour)",
      guests: Number(guests) || 2,
      seatingZone: seatingZone || "Main Dining Hall",
      specialNotes: specialNotes ? String(specialNotes).trim() : "",
      status: "confirmed",
      createdAt: new Date().toISOString(),
      source: "Website Direct (Online Booking)",
    };

    const currentReservations = readReservations();
    currentReservations.unshift(newReservation);
    saveReservations(currentReservations);

    console.log(`[BOOKING CREATED] ${newReservation.bookingRef} - ${newReservation.fullName} (${newReservation.guests} guests) for ${newReservation.date} ${newReservation.time}`);

    res.status(201).json({
      success: true,
      message: "Reservation confirmed successfully.",
      reservation: newReservation,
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
