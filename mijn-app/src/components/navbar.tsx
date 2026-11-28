import mark from "../assets/mark.svg";
import Button from "../components/button"
import AdminBadge from "./admin_badge";
import Uitlog_Button from "../assets/Uitlog_Button.svg"
import Vierkant_Geen_Kleur from "../assets/Vierkant_Geen_Kleur.svg"
import Driehoek_Kleur from "../assets/Driehoek_Kleur.svg"
import Cirkel_Kleur from "../assets/Cirkel_Kleur.svg"
import { NavLink } from "react-router";

const navItems = [
  { label: "Boeken", to: "/boeken", icon: Vierkant_Geen_Kleur },
  { label: "Auteurs", to: "/auteurs", icon: Cirkel_Kleur },
  { label: "Genres", to: "/genres", icon: Driehoek_Kleur },
];

export default function Navbar() {
  return (
    <header className="w-full bg-paper border-b-2 border-ink">
        <nav className="mx-auto grid min-h-[90px] w-full max-w-[1440px] grid-cols-1 items-center justify-items-center gap-4 px-4 py-5 sm:px-6 lg:grid-cols-[1fr_auto_1fr] lg:gap-6 lg:px-20">
        <div className="shrink-0 whitespace-nowrap lg:justify-self-start">
            <div className="flex items-center gap-3">
                <img src={mark} alt="" aria-hidden="true" className="h-7 w-auto sm:h-8" />
                <span className="font-display text-xl font-semibold leading-tight tracking-tight text-ink sm:text-[26px]">
                Buro<span className="italic">ogappeltjes</span>
                </span>
            </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
        {navItems.map(({ label, to, icon }) => (
            <NavLink
            key={to}
            to={to}
            end
            className={({ isActive }) =>
                `inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink px-4 py-2 font-bold ${
                isActive
                    ? "bg-sunny text-ink shadow-hard"
                    : "bg-paper text-ink-soft shadow-none"
                }`
            }
            >
            <img src={icon} alt="" aria-hidden="true" className="h-5 w-5" />
            {label}
            </NavLink>
        ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-self-end">
        <AdminBadge/>
        <Button icon={Uitlog_Button}>Uitloggen</Button>
        </div>
      </nav>
    </header>
  );
}