"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv = __importStar(require("dotenv"));
const path = __importStar(require("path"));
const fs = __importStar(require("fs"));
const possibleEnvPaths = [
    path.resolve(process.cwd(), ".env"),
    path.resolve(process.cwd(), "../.env"),
];
let envLoaded = false;
let loadedPath = "";
for (const envPath of possibleEnvPaths) {
    if (fs.existsSync(envPath)) {
        const result = dotenv.config({ path: envPath });
        if (!result.error) {
            envLoaded = true;
            loadedPath = envPath;
            break;
        }
    }
}
if (!envLoaded) {
    const result = dotenv.config();
    if (!result.error) {
        envLoaded = true;
        loadedPath = "default (.env in cwd)";
    }
}
if (!process.env.DATABASE_URL) {
    console.error("❌ Error: DATABASE_URL environment variable is not set!");
    console.error("   Please ensure your .env file contains DATABASE_URL");
    if (envLoaded) {
        console.error(`   .env file was found at: ${loadedPath}`);
        console.error("   But DATABASE_URL was not loaded from it.");
    }
    else {
        console.error("   Checked paths:", possibleEnvPaths.join(", "));
    }
    process.exit(1);
}
if (envLoaded) {
    console.log(`✓ Loaded .env from: ${loadedPath}`);
}
const client_1 = require("@prisma/client");
const bcrypt = __importStar(require("bcrypt"));
const prisma = new client_1.PrismaClient();
async function createAdmin(login, password) {
    try {
        if (!login || !password) {
            console.error("Error: Login and password are required");
            process.exit(1);
        }
        if (login.length < 3) {
            console.error("Error: Login must be at least 3 characters long");
            process.exit(1);
        }
        if (password.length < 6) {
            console.error("Error: Password must be at least 6 characters long");
            process.exit(1);
        }
        const existingAdmin = await prisma.admin.findFirst({
            where: { login, deletedAt: null },
        });
        if (existingAdmin) {
            console.error(`Error: Admin with login "${login}" already exists`);
            process.exit(1);
        }
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);
        const admin = await prisma.admin.create({
            data: {
                login,
                password: hashedPassword,
            },
        });
        console.log("✅ Admin created successfully!");
        console.log(`   ID: ${admin.id}`);
        console.log(`   Login: ${admin.login}`);
        console.log(`   Created at: ${admin.createdAt.toISOString()}`);
    }
    catch (error) {
        if (error?.code === "P2021") {
            console.error("❌ Error: Database table 'admins' does not exist.");
            console.error("   This usually means database migrations have not been applied.");
            console.error("   Please run: npm run prisma:migrate:deploy");
            console.error("   Or use: ./create-admin.sh (it should apply migrations automatically)");
        }
        else {
            console.error("Error creating admin:", error);
        }
        process.exit(1);
    }
    finally {
        await prisma.$disconnect();
    }
}
const [, , login, password] = process.argv;
if (!login || !password) {
    console.error("Usage: ts-node create-admin.ts <login> <password>");
    process.exit(1);
}
createAdmin(login, password);
//# sourceMappingURL=create-admin.js.map