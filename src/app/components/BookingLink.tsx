type Props = {
  href: string;
  partner: "Suncamp" | "Bungalow.net";
  place: string;
  card?: boolean;
};

export default function BookingLink({ href, partner, place, card }: Props) {
  const label = partner === "Suncamp" ? "Voir les prix et disponibilités" : "Voir les locations";
  return (
    <div className={card ? "booking-link booking-card" : "booking-link"}>
      <a className="button button-primary" href={href} target="_blank"
        rel="sponsored nofollow noopener noreferrer"
        aria-label={`${label} sur ${partner} pour ${place} (nouvel onglet)`}>
        {label} <span aria-hidden="true">↗</span>
      </a>
      <small>{partner} · Lien affilié sans surcoût</small>
    </div>
  );
}
