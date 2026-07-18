interface MicrophoneHelpProps {
  message: string;
}

export function MicrophoneHelp({ message }: MicrophoneHelpProps) {
  if (!message) {
    return null;
  }

  return (
    <p className="shrink-0 truncate rounded-md bg-amber-50 px-2 py-1 text-center text-[10px] text-amber-800">
      {message}
    </p>
  );
}
