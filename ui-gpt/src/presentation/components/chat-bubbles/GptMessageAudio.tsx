import { MarkdownRenderer } from '../markdown/MarkdownRenderer';

interface Props {
  audio: string;
  text: string;
  isVisible?: boolean;
}

export const GptMessageAudio = ({ audio, text, isVisible = true }: Props) => {
  return (
    <div className={`col-start-1 col-end-8 p-3 rounded-lg ${!isVisible ? 'hidden' : ''}`}>
      <div className="flex flex-row items-center">
        <div className="flex items-center justify-center h-10 w-10 rounded-full bg-green-600 shrink-0">
          G
        </div>

        <div className="relative ml-3 text-sm bg-black/25 pt-3 pb-2 px-4 shadow rounded-xl">
          <MarkdownRenderer content={text} />
          <audio controls src={audio} className="w-full block" autoPlay />
        </div>
      </div>
    </div>
  );
};
