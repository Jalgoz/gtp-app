import OpenAI from 'openai';

interface Options {
  threadId: string;
}

export const getMessageListUseCase = async (
  openai: OpenAI,
  options: Options,
) => {
  const { threadId } = options;

  const messageList = await openai.beta.threads.messages.list(threadId);

  console.log(messageList);

  const messages = messageList.data.map((message) => ({
    role: message.role,
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-member-access
    content: message.content.map((part) => (part as any).text.value),
  }));

  return messages;
};
