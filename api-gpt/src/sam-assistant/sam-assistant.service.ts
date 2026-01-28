import { Injectable } from '@nestjs/common';

import OpenAI from 'openai';
import {
  checkCompleteStatusUseCase,
  createMessageUseCase,
  createRunUseCase,
  createThreadUseCase,
  getMessageListUseCase,
} from './use-cases';
import { QuestionDto } from './dto/question.dto';

@Injectable()
export class SamAssistantService {
  private openia = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  async createThread() {
    return await createThreadUseCase(this.openia);
  }

  async userQuestion(questionDto: QuestionDto) {
    const { threadId, question } = questionDto;

    await createMessageUseCase(this.openia, {
      threadId,
      question,
    });

    const run = await createRunUseCase(this.openia, { threadId });

    await checkCompleteStatusUseCase(this.openia, { threadId, runId: run.id });

    const messages = await getMessageListUseCase(this.openia, { threadId });

    return messages.reverse();
  }
}
