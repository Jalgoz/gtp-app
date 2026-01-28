import { useState } from 'react';
import { GptMessage, MyMessage, TypingLoader, TextMessageBox } from '../../components';
import { imageGenerationUseCase } from '../../../core/use-cases';
import { GptMessageImage } from '../../components/chat-bubbles/GptMessageImage';

interface Message {
  id?: string;
  text: string;
  isGpt: boolean;
  info?: {
    imageUrl: string;
    alt: string;
  };
}

export const ImageGenerationPage = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([]);

  const handlePost = async (message: string) => {
    setIsLoading(true);
    setMessages((prevMessages) => [...prevMessages, { text: message, isGpt: false }]);
    // TODO: UseCase
    const imageInfo = await imageGenerationUseCase(message);
    setIsLoading(false);

    if (!imageInfo) {
      return setMessages((prevMessages) => [
        ...prevMessages,
        { text: 'Hubo un error generando la imagen', isGpt: true },
      ]);
    }

    setMessages((prevMessages) => [
      ...prevMessages,
      {
        text: message,
        isGpt: true,
        info: {
          imageUrl: imageInfo.url,
          alt: imageInfo.alt,
        },
      },
    ]);
    // TODO: Agregar el mensaje de isGPT en true
  };

  return (
    <div className="chat-container">
      <div className="chat-messages">
        <div className="grid grid-cols-12 gap-y-2">
          {/* Bienvenida */}
          <GptMessage text="Que imagen deseas generar hoy?" />

          {messages.map((msg, index) =>
            msg.isGpt ? (
              <GptMessageImage
                key={index}
                imageUrl={msg.info?.imageUrl || ''}
                alt={msg.info?.alt}
              />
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
