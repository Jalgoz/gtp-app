import { useState } from 'react';
import {
  GptMessage,
  MyMessage,
  TypingLoader,
  TextMessageBox,
  GptOrthographyMessage,
} from '../../components';
import { prosConsUseCase } from '../../../core/use-cases';
interface Message {
  id?: string;
  text: string;
  isGpt: boolean;
  gptResponse?: string;
}

export const ProsConsPage = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([]);

  const handlePost = async (inputUserText: string) => {
    setIsLoading(true);
    setMessages((prevMessages) => [...prevMessages, { text: inputUserText, isGpt: false }]);

    // TODO: UseCase
    const { ok, data } = await prosConsUseCase(inputUserText);

    if (!ok) {
      setMessages((prevMessages) => [...prevMessages, { text: data as string, isGpt: true }]);
      setIsLoading(false);
      return;
    }

    setMessages((prevMessages) => [
      ...prevMessages,
      { gptResponse: data as string, text: data as string, isGpt: true },
    ]);
    setIsLoading(false);
  };

  return (
    <div className="chat-container">
      <div className="chat-messages">
        <div className="grid grid-cols-12 gap-y-2">
          {/* Bienvenida */}
          <GptMessage text="Puedes ingresar los puntos que quieres que compare y te daré mi punto de vista y sus pros y contras." />

          {messages.map((msg, index) =>
            msg.isGpt ? (
              <GptOrthographyMessage key={index} response={msg.gptResponse as string} />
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
