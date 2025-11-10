import { useState } from 'react';
import {
  GptMessage,
  MyMessage,
  TypingLoader,
  TextMessageBoxSelect,
  GptMessageAudio,
} from '../../components';
import { textToAudioUseCase } from '../../../core/use-cases';

interface TextMessage {
  id?: string;
  text: string;
  isGpt: boolean;
  type: 'text';
}

interface AudioMessage {
  text: string;
  isGpt: boolean;
  audio: string;
  type: 'audio';
}

type Message = TextMessage | AudioMessage;

const voices = [
  { id: 'alloy', text: 'Alloy' },
  { id: 'ash', text: 'Ash' },
  { id: 'ballad', text: 'Ballad' },
  { id: 'coral', text: 'Coral' },
  { id: 'echo', text: 'Echo' },
  { id: 'sage', text: 'Sage' },
  { id: 'shimmer', text: 'Shimmer' },
  { id: 'verse', text: 'Verse' },
  { id: 'marin', text: 'Marin' },
  { id: 'cedar', text: 'Cedar' },
];

const disclaimerText = `
**Que audio quieres generar hoy?**

(\`Todo el audio generado es por IA\`)
`;

export const TextToAudioPage = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([]);

  const handlePost = async (message: string, selectedVoice: string) => {
    setIsLoading(true);
    setMessages((prevMessages) => [...prevMessages, { text: message, isGpt: false, type: 'text' }]);
    // TODO: UseCase
    const { ok, data } = await textToAudioUseCase(message, selectedVoice);
    setIsLoading(false);

    if (!ok) return;

    setMessages((prevMessages) => [
      ...prevMessages,
      { audio: data as string, isGpt: true, type: 'audio', text: `${selectedVoice} - ${message}` },
    ]);

    // TODO: Agregar el mensaje de isGPT en true
  };

  return (
    <div className="chat-container">
      <div className="chat-messages">
        <div className="grid grid-cols-12 gap-y-2">
          {/* Bienvenida */}
          <GptMessage text={disclaimerText} />

          {messages.map((msg, index) =>
            msg.isGpt && msg.type === 'audio' ? (
              <GptMessageAudio key={index} audio={msg.audio} text={msg.text} />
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

      <TextMessageBoxSelect
        onSendMessage={handlePost}
        placeholder="Escribe aquí lo que deseas"
        options={voices}
      />
    </div>
  );
};
