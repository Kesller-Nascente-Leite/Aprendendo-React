import { ChatTeardropDotsIcon } from "@phosphor-icons/react";
import { Popover, PopoverButton, PopoverPanel} from "@headlessui/react";

export function Widget() {
  // Valor inicial, mudar o valor do estado
  // const [isWidgetOpen, setIsWidgetOpen] = useState(false);

  // function toggleWidgetVisibility() {
  //   // valor para o contrario do valor atuas
  //   setIsWidgetOpen(!isWidgetOpen);
  // }

  return (
    <Popover className="absolute bottom-4 right-4">
      <PopoverPanel>Hello, World</PopoverPanel>

      <PopoverButton className="flex bg-[#8257e6] rounded-full px-3 h-12 text-white items-center group">
        <ChatTeardropDotsIcon className="w-6 h-6" />

        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-linear">
          <span className="pl-2"></span>Feedback
        </span>
      </PopoverButton>
    </Popover>
  );
}
