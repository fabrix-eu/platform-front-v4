import type { ReactNode } from "react";
import {
  Bell,
  BookOpen,
  Building2,
  Calendar,
  Compass,
  Database,
  FolderKanban,
  Home,
  LayoutDashboard,
  Lightbulb,
  Map,
  MessageSquare,
  Network,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import { canSeeCityData, isAdmin, isFacilitator, type MeOrganization, type User } from "@/lib/auth";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { DisabledNavItem, NavLink } from "@/components/ui/NavLink";
import type { UnreadCounts } from "./useUnreadCounts";

function Group({ label, children }: { label?: string; children: ReactNode }) {
  return (
    <div className="mt-6 space-y-0.5 first:mt-3">
      {label && <Eyebrow className="mb-2 truncate px-3">{label}</Eyebrow>}
      {children}
    </div>
  );
}

interface NavSectionsProps {
  me: User;
  currentOrg: MeOrganization | undefined;
  counts: UnreadCounts;
}

// Flat, single level: the whole network first, then the facilitator's CRM, then
// the current organisation, then personal.
export function NavSections({ me, currentOrg, counts }: NavSectionsProps) {
  const orgSlug = currentOrg?.organization_slug;

  return (
    <>
      <Group>
        {orgSlug ? (
          <NavLink to="/$orgSlug/dashboard" params={{ orgSlug }} icon={Home}>
            Home
          </NavLink>
        ) : (
          <NavLink to="/home" icon={Home}>
            Home
          </NavLink>
        )}
        <NavLink to="/marketplace" icon={ShoppingBag}>Marketplace</NavLink>
        <NavLink to="/events" icon={Calendar}>Events</NavLink>
        <NavLink to="/global" icon={Map}>Directory</NavLink>
      </Group>

      {/* One entry per network: each has its own dashboard, so there is nothing
          to switch between once you are inside one. */}
      {isFacilitator(me) && (
        <Group label="Facilitator">
          {me.networks.length > 0 ? (
            me.networks.map((network) => (
              <NavLink key={network.id} to="/facilitator/$networkSlug" params={{ networkSlug: network.slug }} icon={FolderKanban}>
                {network.name}
              </NavLink>
            ))
          ) : (
            <NavLink to="/facilitator" icon={LayoutDashboard}>Dashboard</NavLink>
          )}
        </Group>
      )}

      {orgSlug ? (
        <Group label={currentOrg.organization_name}>
          <NavLink to="/$orgSlug/profile" params={{ orgSlug }} icon={Building2}>Profile</NavLink>
          <NavLink to="/$orgSlug/assessments" params={{ orgSlug }} icon={Compass}>Compass</NavLink>
          {/* Connections carries "add a partner" — the primary referral loop.
              The team lives in the profile editor, as its Team tab. */}
          <NavLink to="/$orgSlug/relations" params={{ orgSlug }} icon={Network}>Connections</NavLink>
          <NavLink to="/$orgSlug/messages" params={{ orgSlug }} icon={MessageSquare} count={counts.messages} alert>
            Messages
          </NavLink>
        </Group>
      ) : (
        <Group>
          {/* Messaging is between organisations, so without one there is nobody to
              write as. The entry stays, carrying the reason: removing it would just
              leave a hole where a section used to be. */}
          <DisabledNavItem icon={MessageSquare} hint="Messages travel between organisations. Add yours to start writing.">
            Messages
          </DisabledNavItem>
        </Group>
      )}

      <Group label="Resources">
        <NavLink to="/manual" icon={BookOpen}>User manual</NavLink>
        <NavLink to="/use-cases" icon={Lightbulb}>Use cases</NavLink>
        {canSeeCityData(me) && <NavLink to="/data/map" icon={Database}>Data</NavLink>}
      </Group>

      {isAdmin(me) && (
        <Group label="Admin">
          <NavLink to="/admin/organizations" icon={ShieldCheck}>Administration</NavLink>
        </Group>
      )}

      {/* Settings is not a place, it is your account — it lives in the user menu, under
          your own name, rather than among the sections of the platform. */}
      <Group>
        <NavLink to="/notifications" icon={Bell} count={counts.notifications} alert>Notifications</NavLink>
      </Group>
    </>
  );
}
