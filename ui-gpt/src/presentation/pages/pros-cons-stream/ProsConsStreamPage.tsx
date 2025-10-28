import { useRef, useState } from 'react';
import { GptMessage, MyMessage, TypingLoader, TextMessageBox } from '../../components';
import { prosConsStreamGeneratorUseCase } from '../../../core/use-cases';

interface Message {
  id?: string;
  text: string;
  gptResponse?: string;
  isGpt: boolean;
  isVisible?: boolean;
}

export const ProsConsStreamPage = () => {
  const abortController = useRef(new AbortController());
  const isRunning = useRef(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([]);

  const handlePost = async (inputUserText: string) => {
    if (isRunning.current) {
      abortController.current.abort();
      abortController.current = new AbortController();
    }

    setIsLoading(true);
    isRunning.current = true;
    setMessages((prevMessages) => [...prevMessages, { text: inputUserText, isGpt: false }]);
    // TODO: UseCase
    const stream = prosConsStreamGeneratorUseCase(inputUserText, abortController.current.signal);

    if (!stream) {
      setMessages((prevMessages) => [
        ...prevMessages,
        { text: 'No se pudo procesar su solicitud', isGpt: true },
      ]);
      setIsLoading(false);
      return;
    }

    setMessages((prevMessages) => [...prevMessages, { text: '', isGpt: true, isVisible: false }]);
    for await (const chunk of stream) {
      setIsLoading(false);
      setMessages((prevMessages) => {
        const newMessages = [...prevMessages];
        newMessages[newMessages.length - 1].text = chunk;
        newMessages[newMessages.length - 1].isVisible = true;
        return newMessages;
      });
    }

    isRunning.current = false;
  };

  return (
    <div className="chat-container">
      <div className="chat-messages">
        <div className="grid grid-cols-12 gap-y-2">
          {/* Bienvenida */}
          <GptMessage text="Que deseas comparar hoy?" />

          {messages.map((msg, index) =>
            msg.isGpt ? (
              <GptMessage key={index} text={msg.text} isVisible={msg.isVisible} />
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
