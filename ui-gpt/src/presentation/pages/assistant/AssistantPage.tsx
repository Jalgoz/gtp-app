import { useEffect, useState } from 'react';
import { GptMessage, MyMessage, TextMessageBox, TypingLoader } from '../../components';
import { createThreadUseCase, postQuestionUseCase } from '../../../core/use-cases';
import { Role } from '../../../interfaces/assistant.response';

interface Message {
  id?: string;
  text: string;
  isGpt: boolean;
}

export const AssistantPage = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([]);

  const [threadId, setThreadId] = useState<string>();

  useEffect(() => {
    const threadId = localStorage.getItem('threadId');

    if (threadId) {
      setThreadId(threadId);
    } else {
      createThreadUseCase().then((id: string) => {
        setThreadId(id);
        localStorage.setItem('threadId', id);
      });
    }
  }, []);

  const handlePost = async (message: string) => {
    if (!threadId) return;

    setIsLoading(true);
    setMessages((prevMessages) => [...prevMessages, { text: message, isGpt: false }]);
    // TODO: UseCase

    const replies = await postQuestionUseCase(threadId, message);

    setIsLoading(false);

    console.log(messages.map((message) => ({ text: message.text })));

    replies.forEach((reply) => {
      reply.content.forEach((message) =>
        setMessages((prevMessages) => [
          ...prevMessages,
          { text: message, isGpt: reply.role === Role.Assistant },
        ])
      );
    });
  };

  return (
    <div className="chat-container">
      <div className="chat-messages">
        <div className="grid grid-cols-12 gap-y-2">
          {/* Bienvenida */}
          <GptMessage text="Hola, soy Sam, tu asistente virtual en que puedo ayudarte?" />

          {messages.map((msg, index) =>
            msg.isGpt ? (
              <GptMessage key={index} text={msg.text} />
            ) : (
              <MyMessage key={index} text={msg.text} />
            )
          )}

          {isLoading && (
            <div className="col-start-1 col-end-12">
              <TypingLoader className="fade-in" />
            </div>
          )}
        </div>
      </div>

      <TextMessageBox
        onSendMessage={handlePost}
        placeholder="Escribe aquí lo que deseas"
        disabledCorrections={true}
      />
    </div>
  );
};
