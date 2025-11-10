import { useState } from 'react';
import { GptMessage, MyMessage, TypingLoader, TextMessageBoxFile } from '../../components';
import { audioToTextUseCase } from '../../../core/use-cases';
import { AudioToTextResponse } from '../../../interfaces';

interface Message {
  id?: string;
  text: string | null;
  isGpt: boolean;
}

export const AudioToTextPage = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([]);

  const handlePost = async (message: string | null, audioFile: File) => {
    setIsLoading(true);
    setMessages((prevMessages) => [...prevMessages, { text: message, isGpt: false }]);
    // TODO: UseCase
    const response: AudioToTextResponse = await audioToTextUseCase(audioFile, message);
    const { ok, data } = response;

    if (!ok) {
      setIsLoading(false);
      return;
    }

    setMessages((prevMessages) => [
      ...prevMessages,
      { text: (data as { text: string }).text, isGpt: true },
    ]);
    setIsLoading(false);
  };

  return (
    <div className="chat-container">
      <div className="chat-messages">
        <div className="grid grid-cols-12 gap-y-2">
          {/* Bienvenida */}
          <GptMessage text="Hola, que audio quieres transcribir hoy ?" />

          {messages.map((msg, index) =>
            msg.isGpt ? (
              <GptMessage key={index} text={msg.text ?? 'Error en la solicitud'} />
            ) : (
              <MyMessage key={index} text={msg.text ?? 'Transcribe el audio'} />
            )
          )}

          {isLoading && (
            <div className="col-start-1 col-end-12">
              <TypingLoader className="fade-in" />
            </div>
          )}
        </div>
      </div>

      <TextMessageBoxFile
        onSendMessage={handlePost}
        placeholder="Escribe aquí lo que deseas"
        disabledCorrections={true}
        accept="audio/*"
      />
    </div>
  );
};
