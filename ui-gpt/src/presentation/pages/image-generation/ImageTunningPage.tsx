import { useState } from 'react';
import {
  GptMessage,
  MyMessage,
  TypingLoader,
  TextMessageBox,
  GptMessageSelectableImage,
} from '../../components';
import { imageGenerationUseCase, imageVariationUseCase } from '../../../core/use-cases';

interface Message {
  id?: string;
  text: string;
  isGpt: boolean;
  info?: {
    imageUrl: string;
    alt: string;
  };
}

export const ImageTunningPage = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      isGpt: true,
      text: 'Imagen base',
      info: {
        alt: 'Imagen base de ejemplo',
        imageUrl: 'http://localhost:3000/gpt/image-generation/1769037224080.png',
      },
    },
  ]);

  const [originalImageAndMask, setOriginalImageAndMask] = useState({
    originalImage: undefined as string | undefined,
    maskImage: undefined as string | undefined,
  });

  const handleVariation = async () => {
    setIsLoading(true);
    const resp = await imageVariationUseCase(originalImageAndMask.originalImage);
    setIsLoading(false);

    if (!resp) return;

    setMessages((prevMessages) => [
      ...prevMessages,
      {
        text: 'Variación',
        isGpt: true,
        info: {
          imageUrl: resp.url,
          alt: resp.alt,
        },
      },
    ]);
  };

  const handlePost = async (message: string) => {
    setIsLoading(true);
    setMessages((prevMessages) => [...prevMessages, { text: message, isGpt: false }]);

    const { originalImage, maskImage } = originalImageAndMask;

    // TODO: UseCase
    const imageInfo = await imageGenerationUseCase(message, originalImage, maskImage);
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
    <>
      {originalImageAndMask.originalImage && (
        <div className="fixed flex flex-col items-center top-10 right-10 z-10 fade-in">
          <span>Editando</span>
          <img
            className="w-48 h-48 object-cover rounded-lg border border-gray-300"
            src={originalImageAndMask.maskImage ?? originalImageAndMask.originalImage}
            alt="Imagen original"
          />

          <button onClick={handleVariation} className="btn-primary mt-2">
            Generar variación
          </button>
        </div>
      )}

      <div className="chat-container">
        <div className="chat-messages">
          <div className="grid grid-cols-12 gap-y-2">
            {/* Bienvenida */}
            <GptMessage text="Que imagen deseas generar hoy?" />

            {messages.map((msg, index) =>
              msg.isGpt ? (
                <GptMessageSelectableImage
                  key={index}
                  imageUrl={msg.info?.imageUrl || ''}
                  alt={msg.info?.alt}
                  onSelectedImage={(maskUrlImage) =>
                    setOriginalImageAndMask({
                      originalImage: msg.info?.imageUrl,
                      maskImage: maskUrlImage,
                    })
                  }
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
    </>
  );
};
