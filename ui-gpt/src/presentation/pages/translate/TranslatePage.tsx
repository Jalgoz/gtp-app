import { useState } from 'react';
import { GptMessage } from '../../components/chat-bubbles/GptMessage';
import { MyMessage } from '../../components/chat-bubbles/MyMessage';
import { TextMessageBoxSelect, TypingLoader } from '../../components';
import { translateUseCase } from '../../../core/use-cases/translate.use-case';

interface Message {
  id?: string;
  text: string;
  isGpt: boolean;
  isVisible?: boolean;
}

const languages = [
  { id: 'alemán', text: 'Alemán' },
  { id: 'árabe', text: 'Árabe' },
  { id: 'español', text: 'Español' },
  { id: 'bengalí', text: 'Bengalí' },
  { id: 'francés', text: 'Francés' },
  { id: 'hindi', text: 'Hindi' },
  { id: 'inglés', text: 'Inglés' },
  { id: 'japonés', text: 'Japonés' },
  { id: 'mandarín', text: 'Mandarín' },
  { id: 'portugués', text: 'Portugués' },
  { id: 'ruso', text: 'Ruso' },
];

export const TranslatePage = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [buttonDisabled, setButtonDisabled] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([]);

  const handlePost = async (inputUserText: string, selectedOption: string) => {
    setIsLoading(true);
    setButtonDisabled(true);
    setMessages((prevMessages) => [
      ...prevMessages,
      { text: `Traduce el siguiente texto al ${selectedOption}: "${inputUserText}"`, isGpt: false },
    ]);

    const stream = translateUseCase(inputUserText, selectedOption);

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

    setButtonDisabled(false);
  };

  return (
    <div className="chat-container">
      <div className="chat-messages">
        <div className="grid grid-cols-12 gap-y-2">
          {/* Bienvenida */}
          <GptMessage text="Que quieres que traduzca hoy?" />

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

      <TextMessageBoxSelect
        onSendMessage={handlePost}
        placeholder="Escribe aquí lo que deseas"
        options={languages}
        buttonDisabled={buttonDisabled}
      />
    </div>
  );
};
