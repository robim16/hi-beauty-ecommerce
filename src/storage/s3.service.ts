import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { S3 } from 'aws-sdk';

@Injectable()
export class S3Service {
  private readonly s3: S3;
  private readonly bucket: string;

  constructor(private readonly config: ConfigService) {
    this.bucket = this.config.getOrThrow<string>('aws.bucket');

    this.s3 = new S3({
      endpoint: this.config.get<string>('aws.endpoint'),
      region: this.config.get<string>('aws.region'),
      s3ForcePathStyle: true,
      credentials: {
        accessKeyId: this.config.getOrThrow<string>('AWS_ACCESS_KEY_ID'),
        secretAccessKey: this.config.getOrThrow<string>(
          'AWS_SECRET_ACCESS_KEY',
        ),
      },
    });
  }

  async uploadReceipt(orderId: string, data: unknown): Promise<string> {
    const key = `receipts/${orderId}.json`;

    await this.s3
      .putObject({
        Bucket: this.bucket,
        Key: key,
        Body: JSON.stringify(data),
        ContentType: 'application/json',
      })
      .promise();

    return key;
  }
}
