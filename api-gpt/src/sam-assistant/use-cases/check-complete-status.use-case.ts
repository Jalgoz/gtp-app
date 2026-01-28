import OpenAI from 'openai';

interface Options {
  threadId: string;
  runId: string;
}

export const checkCompleteStatusUseCase = async (
  openai: OpenAI,
  { threadId, runId }: Options,
): Promise<OpenAI.Beta.Threads.Runs.Run> => {
  const runStatus = await openai.beta.threads.runs.retrieve(runId, {
    thread_id: threadId,
  });

  console.log({ status: runStatus.status });

  if (runStatus.status === 'completed') {
    return runStatus;
  }

  await new Promise((resolve) => setTimeout(resolve, 1000));

  return await checkCompleteStatusUseCase(openai, { threadId, runId });
};
