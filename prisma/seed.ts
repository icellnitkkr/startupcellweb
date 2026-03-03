import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
    console.log("Seeding database...\n");

    // ── 1. Users (1 of each role) ─────────────────────────

    const superAdmin = await prisma.user.upsert({
        where: { email: "superadmin@startupcell.in" },
        update: {},
        create: {
            name: "Super Admin",
            email: "superadmin@startupcell.in",
            password: await hash("SuperAdmin@123", 12),
            role: "SUPER_ADMIN",
            roll_number: 100001,
            branch: "CSE",
            batch: "2023-2027",
            position: "President",
            department: ["Corporate"],
        },
    });

    const admin = await prisma.user.upsert({
        where: { email: "admin@startupcell.in" },
        update: {},
        create: {
            name: "Admin User",
            email: "admin@startupcell.in",
            password: await hash("Admin@123", 12),
            role: "ADMIN",
            roll_number: 100002,
            branch: "IT",
            batch: "2023-2027",
            position: "TechHead",
            department: ["Technical"],
        },
    });

    const member = await prisma.user.upsert({
        where: { email: "member@startupcell.in" },
        update: {},
        create: {
            name: "Cell Member",
            email: "member@startupcell.in",
            password: await hash("Member@123", 12),
            role: "MEMBER",
            roll_number: 100003,
            branch: "CSE",
            batch: "2024-2028",
            position: "Member",
            department: ["Technical"],
        },
    });

    console.log("Users seeded (Super Admin, Admin, Member)");

    // ── 2. Startup Cell Member (Public Profile) ───────────

    await prisma.startupCellMember.createMany({
        data: [
            {
                name: "Super Admin",
                email: "superadmin@startupcell.in",
                roll_number: 100001,
                position: "President",
                department: ["Corporate"],
                branch: "CSE",
                batch: "2023-2027",
                description: "Founder and President of the Startup Cell.",
            },
        ],
        skipDuplicates: true,
    });
    console.log("Public member profile seeded");

    // ── 3. Event ──────────────────────────────────────────

    const event = await prisma.events.upsert({
        where: { eventName: "Startup Weekend 2026" },
        update: {},
        create: {
            eventName: "Startup Weekend 2026",
            description: "A 54-hour event where students pitch ideas, form teams, and build startups.",
            conductedBy: "Startup Cell",
            conductedOn: new Date("2026-04-15T09:00:00"),
            registration_deadline: new Date("2026-04-10T23:59:59"),
            venue: "Innovation Hub",
            status: "UPCOMING",
            prize: "₹50,000",
            is_team_event: true,
            min_team_size: 2,
            max_team_size: 5,
            creator_id: superAdmin.id,
        },
    });
    console.log("Event seeded");

    // ── 4. Notice ─────────────────────────────────────────

    await prisma.notice.create({
        data: {
            headline: "Welcome to the new Startup Cell portal!",
            body: "We are excited to launch our website.",
            category: "General",
            is_pinned: true,
            userID: superAdmin.id,
        },
    });
    console.log("Notice seeded");

    // ── 5. Workshop (Tracker) ─────────────────────────────

    await prisma.workshop.create({
        data: {
            workshop_name: "Product-Market Fit",
            description: "Understanding how to validate ideas.",
            primary_lead: "Admin User",
            date: new Date("2026-03-22T14:00:00"),
            venue: "Room 301, CS Block",
            status: "PENDING",
            expected_count: 40,
            doc_link: "https://docs.google.com/document/d/pmf",
            noc_obtained: true,
            creator_id: admin.id,
        },
    });
    console.log("Workshop tracker seeded");

    // ── 6. Startup Idea ───────────────────────────────────

    const idea = await prisma.startupIdea.create({
        data: {
            title: "CampusEats",
            pitch: "A hyperlocal food delivery app for college campuses.",
            category: "ECOMMERCE",
            stage: "IDEA",
            author_id: member.id,
        },
    });
    console.log("Startup Idea seeded");

    // ── 7. Site Config ────────────────────────────────────

    const siteConfig = [
        { key: "site_name", value: "Startup Cell" },
        { key: "hero_title", value: "Ignite Your Startup Journey" },
    ];

    for (const kv of siteConfig) {
        await prisma.keyValue.upsert({
            where: { key: kv.key },
            update: { value: kv.value },
            create: kv,
        });
    }
    console.log("Key-value site config seeded");

    // ── Done ──────────────────────────────────────────────

    console.log("\nSeed completed!");
    console.log("──────────────────────────────────────");
    console.log("Login credentials:");
    console.log("  Super Admin  → superadmin@startupcell.in / SuperAdmin@123");
    console.log("  Admin        → admin@startupcell.in      / Admin@123");
    console.log("  Member       → member@startupcell.in     / Member@123");
    console.log("──────────────────────────────────────");
}

main()
    .catch((e) => {
        console.error("Seed failed:", e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
