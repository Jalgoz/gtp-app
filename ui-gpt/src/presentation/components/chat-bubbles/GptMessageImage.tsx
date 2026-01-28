interface Props {
  imageUrl: string;
  alt?: string;
  isVisible?: boolean;
  onImageSelected?: (imageUrl: string) => void;
}

export const GptMessageImage = ({ imageUrl, alt, isVisible = true, onImageSelected }: Props) => (
  <div className={`col-start-1 col-end-8 p-3 rounded-lg ${!isVisible ? 'hidden' : ''}`}>
    <div className="flex flex-row items-center">
      <div className="flex items-center justify-center h-10 w-10 rounded-full bg-green-600 shrink-0">
        G
      </div>

      <div className="relative ml-3 text-sm bg-black/25 pt-3 pb-2 px-4 shadow rounded-xl">
        <img
          src={imageUrl}
          alt={alt}
          className="rounded-xl w-96 h-96 object-cover"
          onClick={() => onImageSelected && onImageSelected(imageUrl)}
        />
      </div>
    </div>
  </div>
);
