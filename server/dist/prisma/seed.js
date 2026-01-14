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
const client_1 = require("@prisma/client");
const bcrypt = __importStar(require("bcrypt"));
const prisma = new client_1.PrismaClient();
async function main() {
    const adminLogin = "cheatAdmin";
    const adminPassword = "cheat777";
    const existingAdmin = await prisma.admin.findUnique({
        where: { login: adminLogin },
    });
    if (existingAdmin) {
        console.log(`Admin with login "${adminLogin}" already exists. Skipping seed.`);
        return;
    }
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(adminPassword, saltRounds);
    const admin = await prisma.admin.create({
        data: {
            login: adminLogin,
            password: hashedPassword,
        },
    });
    console.log(`Admin created successfully:`, {
        id: admin.id,
        login: admin.login,
    });
    const faqs = [
        {
            question: "Какие способы оплаты вы принимаете?",
            answer: "Мы принимаем различные способы оплаты, включая кредитные карты, PayPal и криптовалюту. Все платежи обрабатываются безопасно через зашифрованные каналы.",
            sortOrder: 1,
        },
        {
            question: "Могу ли я получить возврат средств, если не удовлетворён?",
            answer: "Возвраты обрабатываются согласно нашей политике возвратов. Пожалуйста, ознакомьтесь с условиями и положениями перед покупкой. Цифровые продукты обычно не подлежат возврату, если нет технической проблемы с нашей стороны.",
            sortOrder: 2,
        },
        {
            question: "Как скачать и установить продукты?",
            answer: "После успешной оплаты вы получите ссылки для скачивания и подробные инструкции по установке по электронной почте. Наша служба поддержки доступна 24/7 для помощи с любыми техническими проблемами.",
            sortOrder: 3,
        },
        {
            question: "Предоставляете ли вы техническую поддержку?",
            answer: "Да, мы предоставляем всестороннюю техническую поддержку для всех наших продуктов. Наша экспертная команда доступна через различные каналы, включая живой чат, электронную почту и систему тикетов для помощи с любыми проблемами или вопросами.",
            sortOrder: 4,
        },
    ];
    for (const faq of faqs) {
        const createdFaq = await prisma.faq.create({
            data: faq,
        });
        console.log(`FAQ created: ${createdFaq.question}`);
    }
    const seoPages = [
        {
            pageType: "HOME",
            keywords: [
                "купить читы",
                "лучшие читы для игр",
                "анти-чит система",
                "гейминговые читы",
                "читы онлайн",
            ],
        },
        {
            pageType: "GAMES",
            keywords: [
                "читы для игр",
                "купить читы онлайн",
                "лучшие игровые читы",
                "анти-чит читы",
                "читы для популярных игр",
            ],
        },
        {
            pageType: "FAQ",
            keywords: [
                "вопросы и ответы",
                "FAQ по читам",
                "помощь покупателям",
                "техническая поддержка",
                "условия возврата",
            ],
        },
    ];
    for (const seoPage of seoPages) {
        const createdSeoPage = await prisma.seoPage.upsert({
            where: {
                pageType: seoPage.pageType,
            },
            update: {
                keywords: seoPage.keywords,
            },
            create: {
                pageType: seoPage.pageType,
                keywords: seoPage.keywords,
            },
        });
        console.log(`SEO page created/updated: ${createdSeoPage.pageType}`);
    }
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map