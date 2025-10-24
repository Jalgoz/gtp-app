import { IsString } from 'class-validator';

export class ProsConsDiscussantDto {
  @IsString()
  readonly prompt: string;
}
