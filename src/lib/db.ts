import Database from 'better-sqlite3'
import path from 'path'
import fs from 'fs'
import bcrypt from 'bcryptjs'

// Ensure data directory exists
const dataDir = path.join(process.cwd(), 'data')
if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
}

const DB_PATH = path.join(dataDir, 'store.db')

let db: Database.Database

function getDb(): Database.Database {
    if (!db) {
        db = new Database(DB_PATH)
        db.pragma('journal_mode = WAL')
        db.pragma('foreign_keys = ON')
        initializeDb(db)
    }
    return db
}

function initializeDb(database: Database.Database) {
    database.exec(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            phone TEXT,
            address TEXT,
            google_id TEXT UNIQUE,
            created_at TEXT DEFAULT (datetime('now'))
        );

        CREATE TABLE IF NOT EXISTS orders (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            customer_name TEXT NOT NULL,
            customer_phone TEXT NOT NULL,
            customer_email TEXT NOT NULL,
            customer_address TEXT NOT NULL,
            total REAL NOT NULL,
            payment_method TEXT NOT NULL,
            payment_status TEXT NOT NULL DEFAULT 'pending',
            razorpay_order_id TEXT,
            razorpay_payment_id TEXT,
            created_at TEXT DEFAULT (datetime('now')),
            FOREIGN KEY (user_id) REFERENCES users(id)
        );

        CREATE TABLE IF NOT EXISTS order_items (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            order_id INTEGER NOT NULL,
            medicine_id TEXT NOT NULL,
            medicine_name TEXT NOT NULL,
            type TEXT,
            dosage TEXT,
            quantity INTEGER NOT NULL,
            price REAL NOT NULL,
            FOREIGN KEY (order_id) REFERENCES orders(id)
        );

        CREATE TABLE IF NOT EXISTS admin (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            password_hash TEXT NOT NULL
        );
    `)

    // Seed admin account if not exists
    const adminExists = database.prepare('SELECT id FROM admin WHERE username = ?').get('admin')
    if (!adminExists) {
        const hash = bcrypt.hashSync('Admin@12345', 12)
        database.prepare('INSERT INTO admin (username, password_hash) VALUES (?, ?)').run('admin', hash)
        console.log('[DB] Admin account seeded.')
    }
}

export { getDb }

// ─── User Operations ────────────────────────────────────────────────────────

export interface DbUser {
    id: number
    name: string
    email: string
    phone: string | null
    address: string | null
    google_id: string | null
    created_at: string
}

export function findUserByEmail(email: string): DbUser | undefined {
    return getDb().prepare('SELECT * FROM users WHERE email = ?').get(email) as DbUser | undefined
}

export function findUserByGoogleId(googleId: string): DbUser | undefined {
    return getDb().prepare('SELECT * FROM users WHERE google_id = ?').get(googleId) as DbUser | undefined
}

export function createUser(data: { name: string; email: string; google_id?: string; phone?: string; address?: string }): DbUser {
    const stmt = getDb().prepare(
        'INSERT INTO users (name, email, google_id, phone, address) VALUES (?, ?, ?, ?, ?) RETURNING *'
    )
    return stmt.get(data.name, data.email, data.google_id ?? null, data.phone ?? null, data.address ?? null) as DbUser
}

export function upsertGoogleUser(data: { name: string; email: string; google_id: string }): DbUser {
    const existing = findUserByEmail(data.email)
    if (existing) {
        // Update google_id if not set
        if (!existing.google_id) {
            getDb().prepare('UPDATE users SET google_id = ? WHERE email = ?').run(data.google_id, data.email)
        }
        return findUserByEmail(data.email)!
    }
    return createUser(data)
}

export function updateUserProfile(userId: number, data: { phone?: string; address?: string; name?: string }) {
    const fields: string[] = []
    const values: unknown[] = []
    if (data.name !== undefined) { fields.push('name = ?'); values.push(data.name) }
    if (data.phone !== undefined) { fields.push('phone = ?'); values.push(data.phone) }
    if (data.address !== undefined) { fields.push('address = ?'); values.push(data.address) }
    if (fields.length === 0) return
    values.push(userId)
    getDb().prepare(`UPDATE users SET ${fields.join(', ')} WHERE id = ?`).run(...values)
}

// ─── Order Operations ────────────────────────────────────────────────────────

export interface OrderItem {
    medicine_id: string
    medicine_name: string
    type: string
    dosage: string
    quantity: number
    price: number
}

export interface CreateOrderInput {
    user_id?: number
    customer_name: string
    customer_phone: string
    customer_email: string
    customer_address: string
    total: number
    payment_method: string
    payment_status: string
    razorpay_order_id?: string
    razorpay_payment_id?: string
    items: OrderItem[]
}

export function createOrder(input: CreateOrderInput): number {
    const database = getDb()
    const insertOrder = database.prepare(`
        INSERT INTO orders (user_id, customer_name, customer_phone, customer_email, customer_address, total, payment_method, payment_status, razorpay_order_id, razorpay_payment_id)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `)
    const insertItem = database.prepare(`
        INSERT INTO order_items (order_id, medicine_id, medicine_name, type, dosage, quantity, price)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `)

    const transaction = database.transaction(() => {
        const result = insertOrder.run(
            input.user_id ?? null,
            input.customer_name,
            input.customer_phone,
            input.customer_email,
            input.customer_address,
            input.total,
            input.payment_method,
            input.payment_status,
            input.razorpay_order_id ?? null,
            input.razorpay_payment_id ?? null
        )
        const orderId = result.lastInsertRowid as number
        for (const item of input.items) {
            insertItem.run(orderId, item.medicine_id, item.medicine_name, item.type, item.dosage, item.quantity, item.price)
        }
        return orderId
    })

    return transaction() as number
}

export function updateOrderPayment(orderId: number, data: { payment_status: string; razorpay_payment_id?: string }) {
    getDb().prepare(
        'UPDATE orders SET payment_status = ?, razorpay_payment_id = ? WHERE id = ?'
    ).run(data.payment_status, data.razorpay_payment_id ?? null, orderId)
}

export interface DbOrder {
    id: number
    customer_name: string
    customer_phone: string
    customer_email: string
    customer_address: string
    total: number
    payment_method: string
    payment_status: string
    razorpay_order_id: string | null
    razorpay_payment_id: string | null
    created_at: string
    items?: DbOrderItem[]
}

export interface DbOrderItem {
    id: number
    medicine_name: string
    type: string
    dosage: string
    quantity: number
    price: number
}

export function getAllOrders(): DbOrder[] {
    return getDb().prepare('SELECT * FROM orders ORDER BY created_at DESC').all() as DbOrder[]
}

export function getOrderById(orderId: number): DbOrder | undefined {
    const order = getDb().prepare('SELECT * FROM orders WHERE id = ?').get(orderId) as DbOrder | undefined
    if (order) {
        order.items = getDb().prepare('SELECT * FROM order_items WHERE order_id = ?').all(orderId) as DbOrderItem[]
    }
    return order
}

export function getOrdersWithItems(): DbOrder[] {
    const orders = getAllOrders()
    const itemStmt = getDb().prepare('SELECT * FROM order_items WHERE order_id = ?')
    return orders.map(order => ({
        ...order,
        items: itemStmt.all(order.id) as DbOrderItem[]
    }))
}

// ─── Admin Operations ────────────────────────────────────────────────────────

export function findAdmin(username: string): { id: number; username: string; password_hash: string } | undefined {
    return getDb().prepare('SELECT * FROM admin WHERE username = ?').get(username) as { id: number; username: string; password_hash: string } | undefined
}
