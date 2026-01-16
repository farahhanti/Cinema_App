// store/db.ts
import { Platform } from "react-native";
import * as SQLite from "expo-sqlite";
import type { Booking, Ticket, BookingStatus } from "@/types/models";

type Params = (string | number | null)[];

const isWeb = Platform.OS === "web";

// ---------- tiny JSON helpers ----------
const toJson = (v: any) => {
  try {
    return JSON.stringify(v ?? null);
  } catch {
    return "null";
  }
};

const fromJson = <T>(v: any, fallback: T): T => {
  try {
    if (v == null || v === "") return fallback;
    return JSON.parse(v);
  } catch {
    return fallback;
  }
};

// ---------- db singleton ----------
let dbPromise: Promise<any> | null = null;

async function db() {
  if (isWeb) return null;

  if (!dbPromise) {
    dbPromise = (async () => {
      const d = await SQLite.openDatabaseAsync("cinema.db");
      await d.execAsync("PRAGMA journal_mode = WAL;");
      await d.execAsync("PRAGMA foreign_keys = ON;");
      return d;
    })();
  }

  return dbPromise;
}

// ---------- init ----------
export async function initDB() {
  const d = await db();
  if (!d) return;

  await d.execAsync(`
    CREATE TABLE IF NOT EXISTS bookings (
      id TEXT PRIMARY KEY,
      userId TEXT,
      showTimeId TEXT,
      movieId TEXT,
      cinemaId TEXT,
      hallId TEXT,
      seats TEXT,
      totalPrice REAL,
      status TEXT,
      bookingDate TEXT,
      qrCode TEXT
    );
  `);

  await d.execAsync(`
    CREATE TABLE IF NOT EXISTS tickets (
      id TEXT PRIMARY KEY,
      bookingId TEXT,
      movie TEXT,
      cinema TEXT,
      hall TEXT,
      showTimeId TEXT,
      showDate TEXT,
      showTime TEXT,
      seats TEXT,
      totalPrice REAL,
      qrCode TEXT,
      status TEXT,
      bookingDate TEXT
    );
  `);
}

// ---------- mappers ----------
const mapBooking = (r: any): Booking => ({
  id: r.id,
  userId: r.userId,
  showTimeId: r.showTimeId,
  movieId: r.movieId,
  cinemaId: r.cinemaId,
  hallId: r.hallId,
  seats: fromJson(r.seats, []),
  totalPrice: r.totalPrice ?? 0,
  status: r.status,
  bookingDate: r.bookingDate,
  qrCode: r.qrCode,
});

const mapTicket = (r: any): Ticket => ({
  id: r.id,
  bookingId: r.bookingId,
  movie: fromJson(r.movie, null),
  cinema: fromJson(r.cinema, null),
  hall: fromJson(r.hall, null),
  showTime: { id: r.showTimeId, date: r.showDate, time: r.showTime } as any,
  seats: fromJson(r.seats, []),
  totalPrice: r.totalPrice ?? 0,
  qrCode: r.qrCode ?? "",
  status: r.status,
  bookingDate: r.bookingDate,
});

// ---------- small query helpers ----------
async function all<T = any>(sql: string, params: Params = []) {
  const d = await db();
  if (!d) return [] as T[];
  return d.getAllAsync<T>(sql, params);
}

async function first<T = any>(sql: string, params: Params = []) {
  const d = await db();
  if (!d) return null as T | null;
  return d.getFirstAsync<T>(sql, params);
}

async function run(sql: string, params: Params = []) {
  const d = await db();
  if (!d) return { changes: 0 as number };
  return d.runAsync(sql, params);
}

// ---------- bookings ----------
export async function addBooking(b: Booking) {
  await run(
    `INSERT OR REPLACE INTO bookings
     (id, userId, showTimeId, movieId, cinemaId, hallId, seats, totalPrice, status, bookingDate, qrCode)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);`,
    [
      b.id,
      b.userId ?? null,
      b.showTimeId ?? null,
      b.movieId ?? null,
      b.cinemaId ?? null,
      b.hallId ?? null,
      toJson(b.seats ?? []),
      b.totalPrice ?? 0,
      (b.status ?? "pending") as BookingStatus,
      b.bookingDate ?? new Date().toISOString(),
      b.qrCode ?? null,
    ]
  );
}

export async function getBookings(status?: BookingStatus) {
  const rows = status
    ? await all("SELECT * FROM bookings WHERE status = ? ORDER BY bookingDate DESC;", [status])
    : await all("SELECT * FROM bookings ORDER BY bookingDate DESC;");
  return rows.map(mapBooking);
}

export async function getBookingById(id: string) {
  const row = await first("SELECT * FROM bookings WHERE id = ?;", [id]);
  return row ? mapBooking(row) : undefined;
}

export async function updateBookingStatus(id: string, status: BookingStatus) {
  await run("UPDATE bookings SET status = ? WHERE id = ?;", [status, id]);
}

// ---------- tickets ----------
export async function addTicket(t: Ticket) {
  await run(
    `INSERT OR REPLACE INTO tickets
     (id, bookingId, movie, cinema, hall, showTimeId, showDate, showTime, seats, totalPrice, qrCode, status, bookingDate)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);`,
    [
      t.id,
      t.bookingId ?? null,
      toJson(t.movie),
      toJson(t.cinema),
      toJson(t.hall),
      t.showTime?.id ?? null,
      t.showTime?.date ?? null,
      t.showTime?.time ?? null,
      toJson(t.seats ?? []),
      t.totalPrice ?? 0,
      t.qrCode ?? null,
      t.status ?? "confirmed",
      t.bookingDate ?? new Date().toISOString(),
    ]
  );
}

export async function getTickets(status?: string) {
  const rows = status
    ? await all("SELECT * FROM tickets WHERE status = ? ORDER BY bookingDate DESC;", [status])
    : await all("SELECT * FROM tickets ORDER BY bookingDate DESC;");
  return rows.map(mapTicket);
}


export async function getTicketById(id: string) {
  const row = await first("SELECT * FROM tickets WHERE id = ?;", [id]);
  return row ? mapTicket(row) : undefined;
}

export async function updateTicketStatus(id: string, status: string) {
  await run("UPDATE tickets SET status = ? WHERE id = ?;", [status, id]);
}

// ---------- default export ----------
export default {
  initDB,
  addBooking,
  getBookings,
  getBookingById,
  updateBookingStatus,
  addTicket,
  getTickets,
  getTicketById,
  updateTicketStatus,
};
