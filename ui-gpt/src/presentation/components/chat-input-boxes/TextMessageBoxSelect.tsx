import { FormEvent, useState } from 'react';

interface Props {
  onSendMessage: (message: string, selectedOption: string) => void;
  placeholder?: string;
  disabledCorrections?: boolean;
  options: Option[];
  buttonDisabled?: boolean;
}

interface Option {
  id: string;
  text: string;
}

const NO_OPTION_SELECTED = '';

export const TextMessageBoxSelect = ({
  onSendMessage,
  placeholder,
  disabledCorrections = false,
  buttonDisabled = false,
  options,
}: Props) => {
  const [message, setMessage] = useState<string>('');
  const [selectedOption, setSelectedOption] = useState<string>('');

  const handleSendMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (message.trim().length === 0) return;
    if (selectedOption === NO_OPTION_SELECTED || selectedOption.trim() === '') return;

    onSendMessage(message.trim(), selectedOption);
    setMessage('');
  };

  return (
    <form
      onSubmit={handleSendMessage}
      className="flex flex-row items-center h-16 rounded-xl bg-white w-full px-4"
    >
      <div className="grow">
        <div className="flex">
          <input
            className="w-full border rounded-xl text-gray-800 focus:outline-none focus:border-e-indigo-300 pl-4 h-10"
            type="text"
            autoFocus
            name="message"
            placeholder={placeholder}
            autoComplete={disabledCorrections ? 'on' : 'off'}
            autoCorrect={disabledCorrections ? 'on' : 'off'}
            spellCheck={disabledCorrections}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <select
            name="select"
            className="w-3/5 ml-5 border rounded-xl text-gray-800 focus:outline-none focus:border-indigo-300 pl-4 h-10"
            value={selectedOption}
            onChange={(e) => setSelectedOption(e.target.value)}
          >
            <option value={NO_OPTION_SELECTED} disabled>
              Seleccione una opción
            </option>
            {options.map(({ id, text }) => (
              <option key={id} value={id}>
                {text}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="ml-4">
        <button className="btn-primary" disabled={message.trim().length === 0 || buttonDisabled}>
          <span className="mr-2">Enviar</span>
          <i className="fa-regular fa-paper-plane"></i>
        </button>
      </div>
    </form>
  );
};
