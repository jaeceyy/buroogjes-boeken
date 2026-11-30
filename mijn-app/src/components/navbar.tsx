import mark from "../assets/mark.svg";
import Button from "../components/button"
import AdminBadge from "./admin_badge";
import Uitlog_Button from "../assets/Uitlog_Button.svg"
import Vierkant_Geen_Kleur from "../assets/Vierkant_Geen_Kleur.svg"
import Vierkant_Kleur from "../assets/Vierkant_Kleur.svg"
import Driehoek_Geen_Kleur from "../assets/Driehoek_Geen_Kleur.svg"
import Driehoek_Kleur from "../assets/Driehoek_Kleur.svg"
import Cirkel_Geen_Kleur from "../assets/Cirkel_Geen_Kleur.svg"
import Cirkel_Kleur from "../assets/Cirkel_Kleur.svg"
import { useState } from "react";
import { NavLink, useNavigate } from "react-router";

const navItems = [
{ label: "Boeken", to: "/boeken", activeIcon: Vierkant_Geen_Kleur, inactiveIcon: Vierkant_Kleur, },
{ label: "Auteurs", to: "/auteurs", activeIcon: Cirkel_Geen_Kleur, inactiveIcon: Cirkel_Kleur, },
{ label: "Genres", to: "/genres", activeIcon: Driehoek_Geen_Kleur, inactiveIcon: Driehoek_Kleur, },
];

export default function Navbar() {
  const navigate = useNavigate();
  const accessToken = sessionStorage.getItem("b302.accessToken");
  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  async function handleLogout() {
    if (!accessToken || loggingOut) return;

    setLoggingOut(true);
    setLogoutError("");

    try {
      const response = await fetch(`${import.meta.env.BASE_URL}api/auth/logout`, {
        method: "POST",
        headers: { Authorization: `Bearer ${accessToken}` },
      });

      // A 401 means the API already considers this token invalid.
      if (!response.ok && response.status !== 401) {
        throw new Error(`Uitloggen mislukt (${response.status}).`);
      }

      sessionStorage.removeItem("b302.accessToken");
      navigate("/", { replace: true });
    } catch {
      setLogoutError("Uitloggen mislukt. Probeer het opnieuw.");
    } finally {
      setLoggingOut(false);
    }
  }
  return (
    <header className="w-full bg-paper border-b-2 border-ink">
        <nav className="mx-auto grid min-h-[90px] w-full max-w-[1440px] grid-cols-1 items-center justify-items-center gap-4 px-4 py-5 sm:px-6 lg:grid-cols-[1fr_auto_1fr] lg:gap-6 lg:px-20">
        <div className="shrink-0 whitespace-nowrap lg:justify-self-start">
            <div className="flex items-center gap-3">
                <img src={mark} alt="" className="h-7 w-auto sm:h-8" />
                <span className="font-display text-xl font-semibold leading-tight tracking-tight text-ink sm:text-[26px]">
                Buro<span className="italic">ogappeltjes</span>
                </span>
            </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
        {navItems.map(({ label, to, activeIcon, inactiveIcon }) => (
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
            {({ isActive }) => (
              <>
                <img
                  src={isActive ? activeIcon : inactiveIcon}
                  alt=""
                  className="h-5 w-5"
                />
                {label}
              </>
            )}
          </NavLink>
        ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-self-end">
        {accessToken ? (
          <>
            <AdminBadge />
            <Button
              type="button"
              variant="logout"
              icon={Uitlog_Button}
              onClick={handleLogout}
              disabled={loggingOut}
            >
              {loggingOut ? "Uitloggen…" : "Uitloggen"}
            </Button>
          </>
        ) : (
          <NavLink to="/" className="font-bold text-cobalt">
            Inloggen
          </NavLink>
        )}

        {logoutError && <p role="alert" className="text-sm text-coral">{logoutError}</p>}
        </div>
      </nav>
    </header>
  );
}