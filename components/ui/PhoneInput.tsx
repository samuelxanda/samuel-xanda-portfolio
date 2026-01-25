import * as React from "react";
import { Check, ChevronsUpDown, Search } from "lucide-react";
import * as RPNInput from "react-phone-number-input";
import flags from "react-phone-number-input/flags";

type PhoneInputProps = Omit<
  React.ComponentProps<"input">,
  "onChange" | "value" | "ref"
> &
  Omit<RPNInput.Props<typeof RPNInput.default>, "onChange"> & {
    onChange?: (value: RPNInput.Value) => void;
  };

const PhoneInput: React.ForwardRefExoticComponent<PhoneInputProps> =
  React.forwardRef<React.ElementRef<typeof RPNInput.default>, PhoneInputProps>(
    ({ className, onChange, value, ...props }, ref) => {
  return (
    <div className={`flex rounded-xl border border-slate-400 focus-within:border-[#0F172A] focus-within:ring-2 focus-within:ring-[#0F172A]/10 transition-all ${className || ''}`} style={{ position: 'relative' }}>
      <RPNInput.default
        ref={ref}
        className="flex flex-1"
        flagComponent={FlagComponent}
        countrySelectComponent={CountrySelect}
        inputComponent={InputComponent}
        smartCaret={false}
        value={value || undefined}
        onChange={(value) => onChange?.(value || ("" as RPNInput.Value))}
        {...props}
      />
    </div>
  );
    },
  );
PhoneInput.displayName = "PhoneInput";

const InputComponent = React.forwardRef<
  HTMLInputElement,
  React.ComponentProps<"input">
>(({ className, ...props }, ref) => (
  <input
    className={`w-full px-4 py-3 rounded-e-xl rounded-s-none border-0 outline-none focus:ring-0 transition-all text-white ${className || ''}`}
    {...props}
    ref={ref}
  />
));
InputComponent.displayName = "InputComponent";

type CountryEntry = { label: string; value: RPNInput.Country | undefined };

type CountrySelectProps = {
  disabled?: boolean;
  value: RPNInput.Country;
  options: CountryEntry[];
  onChange: (country: RPNInput.Country) => void;
};

const CountrySelect = ({
  disabled,
  value: selectedCountry,
  options: countryList,
  onChange,
}: CountrySelectProps) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [searchValue, setSearchValue] = React.useState("");
  const scrollAreaRef = React.useRef<HTMLDivElement>(null);

  const filteredCountries = countryList.filter(({ label }) =>
    label.toLowerCase().includes(searchValue.toLowerCase())
  );

  React.useEffect(() => {
    if (isOpen && scrollAreaRef.current) {
      const viewportElement = scrollAreaRef.current.querySelector(
        "[data-scroll-viewport]"
      );
      if (viewportElement) {
        viewportElement.scrollTop = 0;
      }
    }
  }, [searchValue, isOpen]);

  const buttonRef = React.useRef<HTMLButtonElement>(null);
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          if (!disabled) {
            setIsOpen(!isOpen);
          }
        }}
        disabled={disabled}
        className="flex items-center gap-1 px-3 py-3 border-0 outline-none focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        <FlagComponent
          country={selectedCountry}
          countryName={selectedCountry}
        />
        <ChevronsUpDown
          className={`-mr-2 w-4 h-4 ${disabled ? "hidden" : "opacity-50"}`}
        />
      </button>

      {isOpen && (
        <div 
          ref={dropdownRef}
          className="absolute top-full left-0 mt-1 w-[320px] z-9999 bg-[#18181b] text-white rounded-xl border border-white/10 shadow-2xl"
          style={{ position: 'absolute' }}
        >
            <div className="p-2 border-b border-white/10">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                <input
                  type="text"
                  value={searchValue}
                  onChange={(e) => {
                    e.stopPropagation();
                    setSearchValue(e.target.value);
                  }}
                  onClick={(e) => e.stopPropagation()}
                  placeholder="Search country..."
                  className="w-full pl-9 pr-3 py-2 text-sm rounded-md border border-white/10 bg-zinc-900 text-white placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-600/30"
                />
              </div>
            </div>
            <div
              ref={scrollAreaRef}
              className="max-h-72 overflow-y-auto"
              data-scroll-viewport
            >
              {filteredCountries.length === 0 ? (
                <div className="p-4 text-sm text-zinc-400 text-center">
                  No country found.
                </div>
              ) : (
                <div className="p-1">
                  {filteredCountries.map(({ value, label }) =>
                    value ? (
                      <CountrySelectOption
                        key={value}
                        country={value}
                        countryName={label}
                        selectedCountry={selectedCountry}
                        onChange={onChange}
                        onSelectComplete={() => setIsOpen(false)}
                      />
                    ) : null
                  )}
                </div>
              )}
            </div>
          </div>
      )}
    </div>
  );
};

interface CountrySelectOptionProps extends RPNInput.FlagProps {
  selectedCountry: RPNInput.Country;
  onChange: (country: RPNInput.Country) => void;
  onSelectComplete: () => void;
}

const CountrySelectOption = ({
  country,
  countryName,
  selectedCountry,
  onChange,
  onSelectComplete,
}: CountrySelectOptionProps) => {
  const handleSelect = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onChange(country);
    onSelectComplete();
  };

  const isSelected = country === selectedCountry;

  return (
    <div
      className={`flex items-center gap-2 px-2 py-2 rounded-lg cursor-pointer text-sm transition-colors ${
        isSelected
          ? "bg-blue-600/80 text-white"
          : "hover:bg-zinc-800 text-zinc-200"
      }`}
      onClick={handleSelect}
      onMouseDown={(e) => e.preventDefault()}
      style={{ background: isSelected ? undefined : undefined }}
    >
      <FlagComponent country={country} countryName={countryName} />
      <span className="flex-1">{countryName}</span>
      <span className="text-sm text-zinc-400">{`+${RPNInput.getCountryCallingCode(country)}`}</span>
      <Check
        className={`w-4 h-4 ${isSelected ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
};

const FlagComponent = ({ country, countryName }: RPNInput.FlagProps) => {
  const Flag = flags[country];

  return (
    <span className="flex h-4 w-6 overflow-hidden rounded-sm bg-slate-100">
      {Flag && <Flag title={countryName} />}
    </span>
  );
};

export { PhoneInput };
