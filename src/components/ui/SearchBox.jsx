import { Search } from "lucide-react";
import { Input } from "./Input";

export function SearchBox({ value, onChange, onSubmit, placeholder = "Search products, brands, sellers" }) {
  return (
    <form className="relative w-full" onSubmit={onSubmit}>
      <Input
        aria-label="Search"
        icon={Search}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="pr-4"
      />
    </form>
  );
}
