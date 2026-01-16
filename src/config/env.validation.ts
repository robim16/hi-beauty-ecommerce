
import { IsEnum, IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class EnvValidation {
    @IsEnum(['development', 'test', 'production'])
    NODE_ENV: string;

    @IsNumber()
    PORT: number;

    @IsString()
    @IsNotEmpty()
    MONGO_URI: string;

    @IsString()
    JWT_SECRET: string;

    @IsString()
    JWT_EXPIRES_IN: string;

    @IsString()
    AWS_REGION: string;

    @IsString()
    AWS_S3_BUCKET: string;

    @IsString()
    AWS_S3_ENDPOINT: string;

    @IsString()
    WEBHOOK_SECRET: string;

    @IsString()
    EMAIL_FROM: string;
}
