import { Bell, CheckCheck } from "lucide-react";
import { useHospital } from "../../context/HospitalContext";
const PatientNotifications = () => {
  const { currentUser, notifications, markNotificationRead, markAllNotificationsRead } = useHospital();
  const myNotifs = notifications.filter(
    (n) => n.userId === currentUser?.linkedId || n.userId === "all"
  );
  return <div className="max-w-3xl space-y-6 animate-page-enter">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#292344]">Notifications</h1>
          <p className="text-sm text-[#77718A]">
            Appointment confirmations, cancellations, simulated payment receipts, and clinic notices.
          </p>
        </div>
        <button
    type="button"
    onClick={markAllNotificationsRead}
    className="glass-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold text-[#292344] min-h-[40px]"
  >
          <CheckCheck className="h-4 w-4 text-[#6956A5]" />
          <span>Mark All Read</span>
        </button>
      </div>

      <div className="glass-card-strong rounded-2xl divide-y divide-[#E8E3F2]/80 overflow-hidden">
        {myNotifs.map((n) => <div
    key={n.id}
    className={`p-5 flex items-start justify-between gap-4 transition-colors ${n.read ? "bg-white/75" : "bg-[#EDE9FE]/55"}`}
  >
            <div className="flex items-start gap-3 min-w-0">
              <Bell className={`h-4 w-4 mt-1 shrink-0 ${n.read ? "text-[#9892A6]" : "text-[#6956A5]"}`} />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#292344] break-words">
                  {n.title} {!n.read && <span className="text-xs font-normal text-[#6956A5]">· Unread</span>}
                </p>
                <p className="text-sm text-[#77718A] mt-0.5 break-words">{n.message}</p>
                <p className="text-xs text-[#9892A6] mt-1 font-mono">{n.createdAt} · {n.type}</p>
              </div>
            </div>
            <button
    type="button"
    onClick={() => markNotificationRead(n.id)}
    className="text-xs font-semibold text-[#6956A5] hover:underline shrink-0"
  >
              {n.read ? "Mark Unread" : "Mark Read"}
            </button>
          </div>)}
      </div>
    </div>;
};
export {
  PatientNotifications
};
