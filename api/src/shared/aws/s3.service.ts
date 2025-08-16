import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import { v4 as uuid } from 'uuid';
import { ConfigService } from '@nestjs/config';
// import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
// import { S3 } from "aws-sdk";
// import * as AWS from 'aws-sdk';

@Injectable()
export class S3Service {

  logger: Logger = new Logger(S3Service.name);
  // private awsS3: S3;
  // private readonly s3: S3Client;
  constructor(private readonly configService: ConfigService) {
    // this.awsS3 = new AWS.S3({
    //   accessKeyId: this.configService.get('ACCESS_KEY_ID'),
    //   secretAccessKey: this.configService.get('SECRETE_ACCESS_KEY'),
    // });
    // this.s3 = new S3Client({
    //   region: this.configService.get('REGION'),
    //   credentials: {
    //     accessKeyId: this.configService.get('ACCESS_KEY_ID'),
    //     secretAccessKey: this.configService.get('SECRETE_ACCESS_KEY'),
    //   },
    // });

  }

  // uploadFile = async (
  //   dataBuffer: Buffer | Blob | string,
  //   filename: string,
  // ): Promise<string> => {
  //   try {
  //     // const upload = await this.awsS3
  //     //   .upload({
  //     //     Bucket: this.configService.get('BUCKET_NAME'),
  //     //     Body: dataBuffer,
  //     //     Key: `${uuid()}.${filename.split('.').pop()}`,
  //     //     ACL: 'public-read'
  //     //   },
  //     //     (error) => {
  //     //       if (error) {
  //     //         this.logger.log(error);
  //     //       }
  //     //     }).promise();
  //     // return upload.Location;
  //     // const key: string = `${uuid()}.${filename.split('.').pop()}`;
  //     // await this.s3.send(
  //     //   new PutObjectCommand({
  //     //     Bucket: this.configService.get('BUCKET_NAME'),
  //     //     Key: key,
  //     //     Body: dataBuffer,
  //     //   }),
  //     // );
  //     // return `https://eservicebucket.s3.${this.configService.get('REGION')}.amazonaws.com/${key}`;
  //   } catch (exception: any) {
  //     throw new InternalServerErrorException(exception);
  //   }
  // }
}
