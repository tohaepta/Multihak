"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const app_module_1 = require("./app.module");
const config_1 = require("@nestjs/config");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule, {
        bodyParser: true,
        rawBody: true,
    });
    const configService = app.get(config_1.ConfigService);
    const port = configService.get("PORT") || (process.env.NODE_ENV === "development" ? 3005 : 3002);
    const defaultCorsOrigins = [
        "http://62.181.53.211:3000",
        "https://62.181.53.211:3000",
        "http://62.181.53.211:3001",
        "https://62.181.53.211:3001",
        "http://62.181.53.211:3002",
        "http://localhost:3000",
        "http://localhost:3001",
        "http://localhost:3002",
    ];
    const corsOrigins = process.env.CORS_ORIGIN
        ? [...defaultCorsOrigins, ...process.env.CORS_ORIGIN.split(",").map((origin) => origin.trim())]
        : defaultCorsOrigins;
    if (configService.get("NODE_ENV") === "development") {
        const devOrigins = ["http://localhost:3000", "http://localhost:3001", "http://localhost:3002"];
        devOrigins.forEach((origin) => {
            if (!corsOrigins.includes(origin)) {
                corsOrigins.push(origin);
            }
        });
    }
    console.log(`CORS: Enabling CORS for origins: ${corsOrigins.join(", ")}`);
    app.enableCors({
        origin: corsOrigins,
        credentials: true,
        methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With", "Accept", "Origin"],
        exposedHeaders: ["Content-Type", "Authorization"],
        maxAge: 86400,
    });
    app.setGlobalPrefix("api");
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    }));
    const config = new swagger_1.DocumentBuilder()
        .setTitle("Seller API")
        .setDescription("Seller API documentation")
        .setVersion("1.0")
        .addBearerAuth()
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup("docs", app, document);
    process.on("SIGTERM", async () => {
        await app.close();
    });
    process.on("SIGINT", async () => {
        await app.close();
    });
    await app.listen(port);
    console.log(`Application is running on: http://localhost:${port}`);
    console.log(`Swagger documentation: http://localhost:${port}/api/docs`);
}
bootstrap();
//# sourceMappingURL=main.js.map